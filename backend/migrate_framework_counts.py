"""Backfill ethical framework and other perspective count fields on all dilemma documents.

Adds missing fields:
- utilitarianCount
- deontologicalCount
- virtueCount
- otherPerspectiveChoice1Counter
- otherPerspectiveChoice2Counter
- otherPerspectiveChoice3Counter

This script only sets fields that are currently missing, so existing values are preserved.
"""

import os

from dotenv import load_dotenv
from pymongo import MongoClient


def main() -> None:
    load_dotenv()

    mongo_uri = os.getenv("MONGO_URI")
    mongo_db = os.getenv("MONGO_DB")
    mongo_collection = os.getenv("MONGO_COLLECTION")

    if not mongo_uri or not mongo_db or not mongo_collection:
        raise RuntimeError(
            "Missing MongoDB env vars. Ensure MONGO_URI, MONGO_DB, and MONGO_COLLECTION are set."
        )

    scanned = 0
    updated = 0

    with MongoClient(mongo_uri) as client:
        collection = client[mongo_db][mongo_collection]

        for doc in collection.find(
            {},
            {
                "_id": 1,
                "utilitarianCount": 1,
                "deontologicalCount": 1,
                "virtueCount": 1,
                "otherPerspectiveChoice1Counter": 1,
                "otherPerspectiveChoice2Counter": 1,
                "otherPerspectiveChoice3Counter": 1,
            },
        ):
            scanned += 1
            set_fields = {}

            if "utilitarianCount" not in doc:
                set_fields["utilitarianCount"] = 0
            if "deontologicalCount" not in doc:
                set_fields["deontologicalCount"] = 0
            if "virtueCount" not in doc:
                set_fields["virtueCount"] = 0
            if "otherPerspectiveChoice1Counter" not in doc:
                set_fields["otherPerspectiveChoice1Counter"] = 0
            if "otherPerspectiveChoice2Counter" not in doc:
                set_fields["otherPerspectiveChoice2Counter"] = 0
            if "otherPerspectiveChoice3Counter" not in doc:
                set_fields["otherPerspectiveChoice3Counter"] = 0

            if set_fields:
                collection.update_one({"_id": doc["_id"]}, {"$set": set_fields})
                updated += 1

    print(f"Scanned {scanned} dilemmas.")
    print(f"Updated {updated} dilemmas with missing count fields.")


if __name__ == "__main__":
    main()
