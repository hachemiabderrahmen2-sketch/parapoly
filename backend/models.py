from sqlalchemy import Column, String, Boolean, DateTime, ForeignKey, Float, Integer, Text, JSON
from sqlalchemy.dialects.postgresql import UUID, ARRAY
from sqlalchemy.orm import relationship
import uuid
from datetime import datetime
from database import Base


class User(Base):
    __tablename__ = "users"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    email = Column(String(255), unique=True, index=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    full_name = Column(String(255), nullable=False)
    phone = Column(String(20), nullable=True)
    role = Column(String(50), nullable=False)
    wilaya = Column(String(100), nullable=True)
    is_verified = Column(Boolean, default=False)
    verification_document_url = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # العلاقات
    products = relationship("Product", back_populates="seller")


class Product(Base):
    __tablename__ = "products"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    seller_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    name = Column(String(255), nullable=False)  # الاسم الافتراضي (عربي عادة)
    description = Column(Text, nullable=True)
    wholesale_price = Column(Float, nullable=False)
    retail_price = Column(Float, nullable=False)
    stock_quantity = Column(Integer, nullable=False, default=0)
    category = Column(String(100), nullable=True)
    wilaya = Column(String(100), nullable=True)
    images = Column(ARRAY(String), nullable=True)
    is_available = Column(Boolean, default=True)
    is_trending = Column(Boolean, default=False)
    translations = Column(JSON, nullable=True)  # ✅ حقل الترجمة الاختيارية
    # الصيغة: {"fr": {"name": "...", "description": "..."}, "en": {"name": "...", "description": "..."}}
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # العلاقات
    seller = relationship("User", back_populates="products")
    stock_alerts = relationship("StockAlert", back_populates="product", cascade="all, delete-orphan")


class StockAlert(Base):
    __tablename__ = "stock_alerts"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    product_id = Column(UUID(as_uuid=True), ForeignKey("products.id"), nullable=False)
    user_email = Column(String(255), nullable=False)
    user_phone = Column(String(20), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    # العلاقة مع المنتج
    product = relationship("Product", back_populates="stock_alerts")


class ProductRequest(Base):
    __tablename__ = "product_requests"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    requester_name = Column(String(255), nullable=False)
    requester_email = Column(String(255), nullable=False)
    requester_phone = Column(String(20), nullable=True)
    product_name = Column(String(255), nullable=False)
    specifications = Column(Text, nullable=True)
    target_price = Column(Float, nullable=True)
    wilaya = Column(String(100), nullable=True)
    is_fulfilled = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)