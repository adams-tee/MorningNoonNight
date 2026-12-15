from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import topics

app = FastAPI(
    title="Faith App API",
    description="Helping people learn about God and strengthen their faith.",
    version="2.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

app.include_router(topics.router)


@app.get("/")
async def home():
    return {
        "application": "Morning Noon and Night",
        "status": "online"
    }


@app.get("/health")
async def health():
    return {"status": "healthy"}