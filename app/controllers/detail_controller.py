from bson import ObjectId
from fastapi import APIRouter, HTTPException
from fastapi.responses import JSONResponse
from app.schemas import schemas
from app.services import detail_service
from app.services.detail_service import convert_objectid_to_str

router = APIRouter()


@router.get("/", response_class=JSONResponse)
def get_details(skip: int = 0, limit: int = 10):
    details = detail_service.get_details(skip=skip, limit=limit)
    return JSONResponse(content=[convert_objectid_to_str(detail) for detail in details])


@router.get("/{detail_id}", response_class=JSONResponse)
def get_detail(detail_id: str):
    detail = detail_service.get_detail(ObjectId(detail_id))
    if not detail:
        return JSONResponse(status_code=404, content="Detail not found")
    return JSONResponse(content=convert_objectid_to_str(detail))


@router.post("/", response_class=JSONResponse)
def create_detail(detail: schemas.DetailBase):
    new_detail = detail_service.create_detail(detail)
    return JSONResponse(status_code=201, content=convert_objectid_to_str(new_detail))


@router.put("/{detail_id}", response_class=JSONResponse)
def update_detail(detail_id: str, detail: schemas.DetailBase):
    updated_detail = detail_service.update_detail(ObjectId(detail_id), detail)
    if not updated_detail:
        return JSONResponse(status_code=404, content="Detail not found or no update made.")
    return JSONResponse(content=convert_objectid_to_str(updated_detail))


@router.delete("/{detail_id}", response_class=JSONResponse)
def delete_detail(detail_id: str):
    deleted_detail = detail_service.delete_detail(ObjectId(detail_id))
    if not deleted_detail:
        return JSONResponse(status_code=404, content="Detail not found")
    return JSONResponse(content=convert_objectid_to_str(deleted_detail))
