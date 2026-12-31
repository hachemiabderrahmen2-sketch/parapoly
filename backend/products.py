from fastapi import APIRouter, Depends, UploadFile, File, Form, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
import models
import schemas
from database import get_db
from auth import get_current_user
import cloudinary
import cloudinary.uploader
import os
from dotenv import load_dotenv
import uuid
import json
from typing import List, Optional

load_dotenv()

cloudinary.config(
    cloud_name=os.getenv("CLOUDINARY_CLOUD_NAME"),
    api_key=os.getenv("CLOUDINARY_API_KEY"),
    api_secret=os.getenv("CLOUDINARY_API_SECRET")
)

router = APIRouter(prefix="/api/products", tags=["Products"])


# ==========================================
# 1. إنشاء منتج جديد
# ==========================================
@router.post("/", response_model=schemas.ProductResponse, status_code=201)
async def create_product(
    name: str = Form(...),
    description: str = Form(None),
    wholesale_price: float = Form(...),
    retail_price: float = Form(...),
    stock_quantity: int = Form(...),
    category: str = Form(None),
    wilaya: str = Form(None),
    translations: Optional[str] = Form(None),  # ✅ JSON string للترجمات
    images: List[UploadFile] = File(default=[]),
    current_user: models.User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    image_urls = []
    for img in images:
        file_bytes = await img.read()
        upload_result = cloudinary.uploader.upload(
            file_bytes,
            folder="parapoly_products",
            transformation=[{"width": 800, "height": 800, "crop": "limit"}]
        )
        image_urls.append(upload_result["secure_url"])

    # إذا لم يُرسل البائع ولاية المنتج، نأخذها من حسابه تلقائياً
    product_wilaya = wilaya if wilaya else current_user.wilaya

    # ✅ معالجة الترجمات
    parsed_translations = None
    if translations:
        try:
            parsed_translations = json.loads(translations)
        except json.JSONDecodeError:
            raise HTTPException(status_code=400, detail="صيغة الترجمات غير صحيحة")

    new_product = models.Product(
        seller_id=current_user.id,
        name=name,
        description=description,
        wholesale_price=wholesale_price,
        retail_price=retail_price,
        stock_quantity=stock_quantity,
        category=category,
        wilaya=product_wilaya,
        images=image_urls,
        translations=parsed_translations  # ✅ حفظ الترجمات
    )

    db.add(new_product)
    await db.commit()
    await db.refresh(new_product)

    return new_product


# ==========================================
# 2. جلب جميع المنتجات (عام)
# ==========================================
@router.get("/", response_model=List[schemas.ProductResponse])
async def get_all_products(db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(models.Product).where(models.Product.is_available == True)
    )
    return result.scalars().all()


# ==========================================
# 3. جلب منتجات المستخدم الحالي
# ==========================================
@router.get("/my-products", response_model=List[schemas.ProductResponse])
async def get_my_products(
    current_user: models.User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(models.Product).where(models.Product.seller_id == current_user.id)
    )
    return result.scalars().all()


# ==========================================
# 4. جلب منتج محدد
# ==========================================
@router.get("/{product_id}", response_model=schemas.ProductResponse)
async def get_product_by_id(product_id: uuid.UUID, db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(models.Product).where(models.Product.id == product_id)
    )
    product = result.scalar_one_or_none()

    if not product:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="المنتج غير موجود")

    return product


# ==========================================
# 5. تنبيه التوفر (للمنتجات الموجودة لكن نفدت)
# ==========================================
@router.post("/{product_id}/notify-me", status_code=201)
async def notify_when_available(
    product_id: uuid.UUID,
    alert_data: schemas.StockAlertCreate,
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(models.Product).where(models.Product.id == product_id)
    )
    product = result.scalar_one_or_none()

    if not product:
        raise HTTPException(status_code=404, detail="المنتج غير موجود")

    if product.is_available and product.stock_quantity > 0:
        return {"message": "المنتج متاح حالياً! يمكنك شراؤه مباشرة."}

    new_alert = models.StockAlert(
        product_id=product_id,
        user_email=alert_data.email,
        user_phone=alert_data.phone
    )

    db.add(new_alert)
    await db.commit()

    return {"message": "تم تسجيل طلبك بنجاح! سنعلمك فور توفر المنتج."}


# ==========================================
# 6. طلب منتج مخصص (للمنتجات غير المعروضة)
# ==========================================
@router.post("/request-product", status_code=201)
async def request_custom_product(
    request_data: schemas.ProductRequestCreate,
    db: AsyncSession = Depends(get_db)
):
    new_request = models.ProductRequest(
        requester_name=request_data.name,
        requester_email=request_data.email,
        requester_phone=request_data.phone,
        product_name=request_data.product_name,
        specifications=request_data.specifications,
        target_price=request_data.target_price,
        wilaya=request_data.wilaya
    )

    db.add(new_request)
    await db.commit()

    return {"message": "تم استلام طلبك! سيتواصل معك المقاولون المناسبون قريباً."}