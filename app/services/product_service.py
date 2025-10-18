from bson import ObjectId
from app.db.database import db


def get_products(skip: int = 0, limit: int = 10):
    products = list(db.products.find().skip(skip).limit(limit))
    for product in products:
        product["parts"] = list(db.product_parts.find({"product_id": product["_id"]}))
    return products


def get_product(product_id: ObjectId):
    product = db.products.find_one({"_id": product_id})
    if product:
        product["parts"] = list(db.product_parts.find({"product_id": product_id}))
    return product


def create_product(product_data):
    result = db.products.insert_one({
        "name": product_data.name,
        "description": product_data.description
    })

    product_id = result.inserted_id

    # Додавання деталей до продукту
    if product_data.parts:
        for part in product_data.parts:
            db.product_parts.insert_one({
                "product_id": product_id,
                "detail_id": part.detail_id,
                "quantity": part.quantity
            })
    product = db.products.find_one({"_id": product_id})
    product["parts"] = list(db.product_parts.find({"product_id": product_id}))
    return product


def update_product(product_id: ObjectId, product_data):
    update_data = {
        "name": product_data.name,
        "description": product_data.description
    }

    db.products.update_one(
        {"_id": product_id},
        {"$set": update_data}
    )

    # Оновлення деталей продукту
    db.product_parts.delete_many({"product_id": product_id})

    if product_data.parts:
        for part in product_data.parts:
            db.product_parts.insert_one({
                "product_id": product_id,
                "detail_id": part.detail_id,
                "quantity": part.quantity
            })
    product = db.products.find_one({"_id": product_id})
    product["parts"] = list(db.product_parts.find({"product_id": product_id}))
    return product


def delete_product(product_id: ObjectId):
    db.product_parts.delete_many({"product_id": product_id})
    return db.products.find_one_and_delete({"_id": product_id})


def convert_objectid_to_str(product):
    if "_id" in product:
        product["_id"] = str(product["_id"])
    if "parts" in product:
        for part in product["parts"]:
            if "_id" in part:
                part["_id"] = str(part["_id"])
            if "detail_id" in part:
                part["detail_id"] = str(part["detail_id"])
            if "product_id" in part:
                part["product_id"] = str(part["product_id"])
    return product
