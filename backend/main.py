from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Base
from products import router as products_router
from auth_routes import router as auth_router
from users_routes import router as users_router

app = FastAPI(
    title="Parapoly API",
    description="واجهة برمجة التطبيقات لمنصة بارابولي",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "https://parapoly-eta.vercel.app",
        "https://parapoly.onrender.com"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(products_router)
app.include_router(users_router)  # ✅ جديد

@app.on_event("startup")
async def startup():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

@app.get("/")
async def root():
    return {"message": "مرحباً بك في واجهة Parapoly الخلفية!", "status": "running"}