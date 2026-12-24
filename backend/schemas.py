from pydantic import BaseModel, EmailStr
from typing import Optional, List
import uuid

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

class ProductCreate(BaseModel):
    name: str
    description: Optional[str] = None
    wholesale_price: float
    retail_price: float
    stock_quantity: int
    category: Optional[str] = None

class ProductResponse(BaseModel):
    id: uuid.UUID
    seller_id: uuid.UUID
    name: str
    description: Optional[str] = None
    wholesale_price: float
    retail_price: float
    stock_quantity: int
    category: Optional[str] = None
    images: Optional[List[str]] = []  # <-- الحل الحاسم: قائمة نصوص، وليست نصاً واحداً
    is_available: bool = True
    
    model_config = {"from_attributes": True}