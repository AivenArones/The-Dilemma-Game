import os
from typing import List, Optional

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from pymongo import MongoClient
from pymongo.collection import Collection
from pymongo.errors import DuplicateKeyError


load_dotenv()


# post it note
class PostItNote(BaseModel):
	question: str
	answer: str
	color: str
	name: Optional[str] = None
	date: Optional[str] = None

# conclusion
class Conclusion(BaseModel):
	title: str
	count: int = 0

# other perspective choice
class PerspectiveChoice(BaseModel):
	text: str
	counterpoint: str

# other perspective
class OtherPerspective(BaseModel):
	title: str
	perspective: str
	dilemma: str
	choices: List[PerspectiveChoice] = Field(default_factory=list)

# consequence
class Consequence(BaseModel):
	title: str
	description: str
	choices: List["Choice"] = Field(default_factory=list)

# choice
class Choice(BaseModel):
	text: str
	counterpoint: str
	consequence: Consequence

# dilemma document
class Dilemma(BaseModel):
	dilemma_id: int
	title: str
	briefDescription: str
	description: str
	reflectiveQuestion1: str
	reflectiveQuestion2: str
	reflectiveQuestion3: str
	reflectiveQuestion4: str
	utilitarianCount: int = 0
	deontologicalCount: int = 0
	virtueCount: int = 0
	otherPerspectiveChoice1Counter: int = 0
	otherPerspectiveChoice2Counter: int = 0
	otherPerspectiveChoice3Counter: int = 0
	pastPostItNotes: List[PostItNote] = Field(default_factory=list)
	conclusions: List[Conclusion] = Field(default_factory=list)
	otherPerspective: OtherPerspective
	choices: List[Choice] = Field(default_factory=list)


Choice.model_rebuild()
Consequence.model_rebuild()


MONGO_URI = os.getenv("MONGO_URI")
MONGO_DB = os.getenv("MONGO_DB")
MONGO_COLLECTION = os.getenv("MONGO_COLLECTION")


app = FastAPI(title="Ethical Dilemma API", version="1.0.0")

# Keep CORS open during local frontend/backend development.
app.add_middleware(
	CORSMiddleware,
	allow_origins=["*"],
	allow_credentials=True,
	allow_methods=["*"],
	allow_headers=["*"],
)


mongo_client: Optional[MongoClient] = None


@app.on_event("startup")
def startup_event() -> None:
	global mongo_client
	mongo_client = MongoClient(MONGO_URI)
	dilemmas_collection().create_index("dilemma_id", unique=True)


@app.on_event("shutdown")
def shutdown_event() -> None:
	if mongo_client is not None:
		mongo_client.close()


def dilemmas_collection() -> Collection:
	if mongo_client is None:
		raise HTTPException(
			status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
			detail="MongoDB client is not initialized.",
		)
	return mongo_client[MONGO_DB][MONGO_COLLECTION]


@app.get("/")
def health_check() -> dict:
	try:
		if mongo_client is None:
			raise RuntimeError("MongoDB client is not initialized")
		mongo_client.admin.command("ping")
		return {"status": "ok", "database": "connected"}
	except Exception:
		return {"status": "ok", "database": "disconnected"}

# CRUD operations for dilemmas

# Get all dilemmas
@app.get("/dilemmas", response_model=List[Dilemma])
def get_all_dilemmas() -> List[Dilemma]:
	collection = dilemmas_collection()
	docs = list(collection.find({}, {"_id": 0}).sort("dilemma_id", 1))
	return [Dilemma(**doc) for doc in docs]


# Get dilemma summaries
@app.get("/dilemmas/homepage")
def get_all_dilemma_homepage() -> list:
	collection = dilemmas_collection()
	docs = list(
		collection.find(
			{},
			{"_id": 0, "dilemma_id": 1, "title": 1, "briefDescription": 1},
		).sort("dilemma_id", 1)
	)
	return docs

# Get dilemma by dilemma_id
@app.get("/dilemmas/{dilemma_id}", response_model=Dilemma)
def get_dilemma_by_id(dilemma_id: int) -> Dilemma:
	collection = dilemmas_collection()
	doc = collection.find_one({"dilemma_id": dilemma_id}, {"_id": 0})
	if doc is None:
		raise HTTPException(
			status_code=status.HTTP_404_NOT_FOUND,
			detail=f"Dilemma with dilemma_id {dilemma_id} not found.",
		)
	return Dilemma(**doc)

# Create a new dilemma
@app.post("/dilemmas", response_model=Dilemma, status_code=status.HTTP_201_CREATED)
def create_dilemma(payload: Dilemma) -> Dilemma:
	collection = dilemmas_collection()
	try:
		collection.insert_one(payload.model_dump())
	except DuplicateKeyError:
		raise HTTPException(
			status_code=status.HTTP_409_CONFLICT,
			detail=f"Dilemma with dilemma_id {payload.dilemma_id} already exists.",
		)

	created = collection.find_one({"dilemma_id": payload.dilemma_id}, {"_id": 0})
	if created is None:
		raise HTTPException(
			status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
			detail="Failed to load created dilemma.",
		)
	return Dilemma(**created)

# Update dilemma by dilemma_id
@app.patch("/dilemmas/{dilemma_id}/increment/conclusions/{title}",
	response_model=Dilemma,
)
def increment_conclusion_count(
	dilemma_id: int,
	title: str,
) -> Dilemma:
	collection = dilemmas_collection()

	dilemma_exists = collection.find_one({"dilemma_id": dilemma_id}, {"_id": 1})
	if dilemma_exists is None:
		raise HTTPException(
			status_code=status.HTTP_404_NOT_FOUND,
			detail=f"Dilemma with dilemma_id {dilemma_id} not found.",
		)

	result = collection.update_one(
		{"dilemma_id": dilemma_id},
		{"$inc": {"conclusions.$[elem].count": 1}},
		array_filters=[{"elem.title": title}]
	)

	if result.matched_count == 0:
		raise HTTPException(
			status_code=status.HTTP_404_NOT_FOUND,
			detail=f"Conclusion '{title}' not found for dilemma {dilemma_id}.",
		)

	updated = collection.find_one({"dilemma_id": dilemma_id}, {"_id": 0})
	return Dilemma(**updated)

# Add a post-it note to a dilemma
@app.patch(
	"/dilemmas/{dilemma_id}/post-it-notes/{question}/{answer}/{color}/{name}/{date}",
	response_model=Dilemma,
)
def add_post_it_note(
	dilemma_id: int,
	question: str,
	answer: str,
	color: str,
	name: str,
	date: str,
) -> Dilemma:
	collection = dilemmas_collection()

	result = collection.update_one(
		{"dilemma_id": dilemma_id},
		{
			"$push": {
				"pastPostItNotes": {
					"question": question,
					"answer": answer,
					"color": color,
					"name": name,
					"date": date,
				}
			}
		},
	)

	if result.matched_count == 0:
		raise HTTPException(
			status_code=status.HTTP_404_NOT_FOUND,
			detail=f"Dilemma with dilemma_id {dilemma_id} not found.",
		)

	updated = collection.find_one({"dilemma_id": dilemma_id}, {"_id": 0})
	return Dilemma(**updated)

# request to update only utilitarianCount
@app.patch("/dilemmas/{dilemma_id}/increment/framework/utilitarianism", response_model=Dilemma)
def increment_utilitarian_count(dilemma_id: int) -> Dilemma:
	collection = dilemmas_collection()

	result = collection.update_one(
		{"dilemma_id": dilemma_id},
		{"$inc": {"utilitarianCount": 1}}
	)

	if result.matched_count == 0:
		raise HTTPException(
			status_code=status.HTTP_404_NOT_FOUND,
			detail=f"Dilemma with dilemma_id {dilemma_id} not found.",
		)

	updated = collection.find_one({"dilemma_id": dilemma_id}, {"_id": 0})
	return Dilemma(**updated)

# request to update only deontologicalCount
@app.patch("/dilemmas/{dilemma_id}/increment/framework/deontology", response_model=Dilemma)
def increment_deontological_count(dilemma_id: int) -> Dilemma:
	collection = dilemmas_collection()

	result = collection.update_one(
		{"dilemma_id": dilemma_id},
		{"$inc": {"deontologicalCount": 1}}
	)

	if result.matched_count == 0:
		raise HTTPException(
			status_code=status.HTTP_404_NOT_FOUND,
			detail=f"Dilemma with dilemma_id {dilemma_id} not found.",
		)

	updated = collection.find_one({"dilemma_id": dilemma_id}, {"_id": 0})
	return Dilemma(**updated)

# request to update only virtueCount
@app.patch("/dilemmas/{dilemma_id}/increment/framework/virtue", response_model=Dilemma)
def increment_virtue_count(dilemma_id: int) -> Dilemma:
	collection = dilemmas_collection()

	result = collection.update_one(
		{"dilemma_id": dilemma_id},
		{"$inc": {"virtueCount": 1}}
	)

	if result.matched_count == 0:
		raise HTTPException(
			status_code=status.HTTP_404_NOT_FOUND,
			detail=f"Dilemma with dilemma_id {dilemma_id} not found.",
		)

	updated = collection.find_one({"dilemma_id": dilemma_id}, {"_id": 0})
	return Dilemma(**updated)

# request to increment other perspective choice
@app.patch("/dilemmas/{dilemma_id}/increment/other-perspective/choice1", response_model=Dilemma)
def increment_other_perspective_choice1_count(dilemma_id: int) -> Dilemma:
	collection = dilemmas_collection()

	result = collection.update_one(
		{"dilemma_id": dilemma_id},
		{"$inc": {"otherPerspectiveChoice1Counter": 1}}
	)

	if result.matched_count == 0:
		raise HTTPException(
			status_code=status.HTTP_404_NOT_FOUND,
			detail=f"Dilemma with dilemma_id {dilemma_id} not found.",
		)

	updated = collection.find_one({"dilemma_id": dilemma_id}, {"_id": 0})
	return Dilemma(**updated)


@app.patch("/dilemmas/{dilemma_id}/increment/other-perspective/choice2", response_model=Dilemma)
def increment_other_perspective_choice2_count(dilemma_id: int) -> Dilemma:
	collection = dilemmas_collection()

	result = collection.update_one(
		{"dilemma_id": dilemma_id},
		{"$inc": {"otherPerspectiveChoice2Counter": 1}}
	)

	if result.matched_count == 0:
		raise HTTPException(
			status_code=status.HTTP_404_NOT_FOUND,
			detail=f"Dilemma with dilemma_id {dilemma_id} not found.",
		)

	updated = collection.find_one({"dilemma_id": dilemma_id}, {"_id": 0})
	return Dilemma(**updated)


@app.patch("/dilemmas/{dilemma_id}/increment/other-perspective/choice3", response_model=Dilemma)
def increment_other_perspective_choice3_count(dilemma_id: int) -> Dilemma:
	collection = dilemmas_collection()

	result = collection.update_one(
		{"dilemma_id": dilemma_id},
		{"$inc": {"otherPerspectiveChoice3Counter": 1}}
	)

	if result.matched_count == 0:
		raise HTTPException(
			status_code=status.HTTP_404_NOT_FOUND,
			detail=f"Dilemma with dilemma_id {dilemma_id} not found.",
		)

	updated = collection.find_one({"dilemma_id": dilemma_id}, {"_id": 0})
	return Dilemma(**updated)

# delete all post-it notes and reset counters for a dilemma
@app.delete("/dilemmas/{dilemma_id}/post-it-notes", response_model=Dilemma)
def clear_post_it_notes_and_reset_counts(dilemma_id: int) -> Dilemma:
	collection = dilemmas_collection()

	doc = collection.find_one({"dilemma_id": dilemma_id}, {"_id": 0, "conclusions": 1})
	if doc is None:
		raise HTTPException(
			status_code=status.HTTP_404_NOT_FOUND,
			detail=f"Dilemma with dilemma_id {dilemma_id} not found.",
		)

	conclusions = doc.get("conclusions", [])
	reset_conclusions = [{"title": conclusion.get("title", ""), "count": 0} for conclusion in conclusions]

	collection.update_one(
		{"dilemma_id": dilemma_id},
		{
			"$set": {
				"pastPostItNotes": [],
				"utilitarianCount": 0,
				"deontologicalCount": 0,
				"virtueCount": 0,
				"otherPerspectiveChoice1Counter": 0,
				"otherPerspectiveChoice2Counter": 0,
				"otherPerspectiveChoice3Counter": 0,
				"conclusions": reset_conclusions,
			}
		},
	)

	updated = collection.find_one({"dilemma_id": dilemma_id}, {"_id": 0})
	return Dilemma(**updated)