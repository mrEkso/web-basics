from sqlalchemy import Column, Integer, String, ForeignKey, DateTime, Float
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import relationship
from datetime import datetime

Base = declarative_base()


class User(Base):
    __tablename__ = "details"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    number = Column(String(20), nullable=False)
    material = Column(String(100), nullable=True)
    created = Column(DateTime, default=datetime.now)


class Product(Base):
    __tablename__ = "products"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(50), nullable=False)
    description = Column(String(256), nullable=True)
    created = Column(DateTime, default=datetime.now)
    parts = relationship("ProductPart", back_populates="product")


class ProductPart(Base):
    __tablename__ = "product_parts"
    id = Column(Integer, primary_key=True, index=True)
    product_id = Column(Integer, ForeignKey("products.id"), nullable=False)
    detail_id = Column(Integer, ForeignKey("details.id"), nullable=False)
    quantity = Column(Float, nullable=False)

    product = relationship("Product", back_populates="parts")
    detail = relationship("Detail")
