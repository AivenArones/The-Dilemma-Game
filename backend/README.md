# FastAPI + MongoDB Backend

This backend serves ethical dilemma documents from MongoDB.

## 1. Install dependencies

```bash
pip install -r requirements.txt
```

## 2. Configure environment variables

Create a `.env` file in `backend/`:

```env
MONGO_URI=mongodb://localhost:27017
MONGO_DB=ethical_dilemmas
MONGO_COLLECTION=dilemmas
```

## 3. Run the API

```bash
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
```


## Endpoints

- `GET /health`
- `GET /api/dilemmas`
- `GET /api/dilemmas/{dilemma_id}`
- `POST /api/dilemmas`
- `PATCH /api/dilemmas/{dilemma_id}/conclusions/increment`
- `PATCH /api/dilemmas/{dilemma_id}/post-it-notes`

## Example write requests

Create a dilemma (body is the full dilemma JSON):

```json
{
	"id": 3,
	"title": "The Tomb of the Capulets",
	"briefDescription": "...",
	"description": "...",
	"reflectiveQuestion1": "...",
	"reflectiveQuestion2": "...",
	"reflectiveQuestion3": "...",
	"reflectiveQuestion4": "...",
	"pastPostItNotes": [],
	"conclusions": [{ "title": "A Death Chosen", "count": 0 }],
	"otherPerspective": {
		"title": "The Tomb of the Capulets",
		"perspective": "Friar Lawrence",
		"dilemma": "...",
		"choices": [{ "text": "...", "counterpoint": "..." }]
	},
	"choices": []
}
```

Increment a conclusion count:

```json
{
	"title": "A Death Chosen"
}
```

Add one post-it note:

```json
{
	"question": "What does responsibility mean here?",
	"answer": "I think responsibility means acting even if it feels wrong.",
	"color": "#FFEAA7"
}
```

## MongoDB document shape

Store each dilemma document using the same structure, including nested choices:

- `choices -> consequence -> choices -> consequence`
- `otherPerspective.choices`
- `conclusions`
- `pastPostItNotes`

Note: The API excludes MongoDB `_id` in responses and returns data validated against Pydantic models in `main.py`.