import asyncio
from database import engine, Base
import models  # مهم: لاستيراد كل النماذج

async def create_tables():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    print("✅ تم إنشاء الجداول بنجاح!")

if __name__ == "__main__":
    asyncio.run(create_tables())