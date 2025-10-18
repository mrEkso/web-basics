from bson import ObjectId
from passlib.context import CryptContext

from app.db.database import db

# CryptContext instance for password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


def get_details(skip: int = 0, limit: int = 10):
    return list(db.details.find().skip(skip).limit(limit))


def get_detail(detail_id: ObjectId):
    return db.details.find_one({"_id": detail_id})


def create_detail(detail_data):
    result = db.details.insert_one({
        "name": detail_data.name,
        "number": detail_data.number,
        "material": detail_data.material
    })
    return db.details.find_one({"_id": result.inserted_id})


def update_detail(detail_id: ObjectId, detail_data):
    update_data = {
        "name": detail_data.name,
        "number": detail_data.number,
        "material": detail_data.material
    }
    result = db.details.update_one(
        {"_id": detail_id},
        {"$set": update_data}
    )
    updated_detail = db.details.find_one({"_id": detail_id})
    return updated_detail


def delete_detail(detail_id: ObjectId):
    return db.details.find_one_and_delete({"_id": detail_id})


def convert_objectid_to_str(detail):
    if "_id" in detail:
        detail["_id"] = str(detail["_id"])
    return detail
