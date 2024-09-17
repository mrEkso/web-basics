from bson import ObjectId
from fastapi import APIRouter, HTTPException, Depends
from fastapi.responses import JSONResponse
from app.schemas import schemas
from app.services import product_service
from app.services.product_service import convert_objectid_to_str

router = APIRouter()


@router.get("/", response_class=JSONResponse)
def get_products(skip: int = 0, limit: int = 10):
    products = product_service.get_products(skip=skip, limit=limit)
    return JSONResponse(content=[convert_objectid_to_str(product) for product in products])


@router.get("/{product_id}", response_class=JSONResponse)
def get_product(product_id: str):
    product = product_service.get_product(ObjectId(product_id))
    if not product:
        return JSONResponse(status_code=404, content="Product not found")
    return JSONResponse(content=convert_objectid_to_str(product))


@router.post("/", response_class=JSONResponse)
def create_product(product: schemas.ProductCreate):
    new_product = product_service.create_product(product)
    return JSONResponse(status_code=201, content=convert_objectid_to_str(new_product))


@router.put("/{product_id}", response_class=JSONResponse)
def update_product(product_id: str, product: schemas.ProductCreate):
    updated_product = product_service.update_product(ObjectId(product_id), product)
    if not updated_product:
        return JSONResponse(status_code=404, content="Product not found or no update made.")
    return JSONResponse(content=convert_objectid_to_str(updated_product))


@router.delete("/{product_id}", response_class=JSONResponse)
def delete_product(product_id: str):
    deleted_product = product_service.delete_product(ObjectId(product_id))
    if not deleted_product:
        return JSONResponse(status_code=404, content="Product not found")
    return JSONResponse(content=convert_objectid_to_str(deleted_product))
