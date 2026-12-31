from pydantic import BaseModel, EmailStr
from typing import Optional, List, Dict
import uuid


# ==========================================
# User Schemas
# ==========================================
class UserCreate(BaseModel):
    email: EmailStr
    password: str
    full_name: str
    phone: Optional[str] = None
    role: str = "seller"
    wilaya: Optional[str] = None


class UserResponse(BaseModel):
    id: uuid.UUID
    email: str
    full_name: str
    role: str
    wilaya: Optional[str] = None
    is_verified: bool

    model_config = {"from_attributes": True}


# ==========================================
# Product Schemas
# ==========================================
class ProductCreate(BaseModel):
    name: str
    description: Optional[str] = None
    wholesale_price: float
    retail_price: float
    stock_quantity: int
    category: Optional[str] = None
    wilaya: Optional[str] = None
    translations: Optional[Dict[str, Dict[str, str]]] = None  # ✅ الترجمات الاختيارية
    # مثال: {"fr": {"name": "...", "description": "..."}, "en": {"name": "..."}}


class ProductResponse(BaseModel):
    id: uuid.UUID
    seller_id: uuid.UUID
    name: str
    description: Optional[str] = None
    wholesale_price: float
    retail_price: float
    stock_quantity: int
    category: Optional[str] = None
    wilaya: Optional[str] = None
    images: Optional[List[str]] = []
    is_available: bool = True
    translations: Optional[Dict[str, Dict[str, str]]] = None  # ✅ الترجمات

    model_config = {"from_attributes": True}


# ==========================================
# Stock Alert Schemas
# ==========================================
class StockAlertCreate(BaseModel):
    email: EmailStr
    phone: Optional[str] = None


class StockAlertResponse(BaseModel):
    id: uuid.UUID
    product_id: uuid.UUID
    user_email: str
    user_phone: Optional[str] = None
    created_at: Optional[object] = None

    model_config = {"from_attributes": True}


# ==========================================
# Product Request Schemas
# ==========================================
class ProductRequestCreate(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    product_name: str
    specifications: Optional[str] = None
    target_price: Optional[float] = None
    wilaya: Optional[str] = None


class ProductRequestResponse(BaseModel):
    id: uuid.UUID
    requester_name: str
    requester_email: str
    requester_phone: Optional[str] = None
    product_name: str
    specifications: Optional[str] = None
    target_price: Optional[float] = None
    wilaya: Optional[str] = None
    is_fulfilled: bool
    created_at: Optional[object] = None

    model_config = {"from_attributes": True}