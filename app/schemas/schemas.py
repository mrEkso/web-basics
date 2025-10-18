from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime


class DetailBase(BaseModel):
    name: str
    number: str
    material: Optional[str] = None


class Detail(DetailBase):
    id: int
    created: datetime

    class Config:
        from_attributes = True


class ProductPartBase(BaseModel):
    detail_id: str
    quantity: int


class ProductPart(ProductPartBase):
    id: int
    product_id: str

    class Config:
        from_attributes = True


class ProductBase(BaseModel):
    name: str
    description: Optional[str] = None


class ProductCreate(ProductBase):
    parts: List[ProductPartBase] = []


class Product(ProductBase):
    id: int
    created: datetime
    parts: List[ProductPart] = []

    class Config:
        from_attributes = True
