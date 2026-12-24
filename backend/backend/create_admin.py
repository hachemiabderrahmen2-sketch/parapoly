import asyncio
import uuid
from datetime import datetime
from sqlalchemy import select
from database import engine, AsyncSessionLocal, Base
import models
from auth import get_password_hash

async def create_admin():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    async with AsyncSessionLocal() as session:
        result = await session.execute(
            select(models.User).where(models.User.email == "admin@parapoly.dz")
        )
        if result.scalar_one_or_none():
            print("Admin already exists!")
            return

        admin = models.User(
            id=uuid.uuid4(),
            email="admin@parapoly.dz",
            password_hash=get_password_hash("Admin@2026!"),
            full_name="مدير المنصة",
            phone="0550000000",
            role="admin",
            wilaya="الجزائر العاصمة",
            is_verified=True,
            created_at=datetime.utcnow(),
            updated_at=datetime.utcnow(),
        )
        session.add(admin)
        await session.commit()
        print("Admin created successfully!")
        print("Email: admin@parapoly.dz")
        print("Password: Admin@2026!")

asyncio.run(create_admin())