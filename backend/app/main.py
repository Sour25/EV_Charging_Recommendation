
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes import (
    stations,
    demand,
    population,
    predictions,
    recommendations
)

app = FastAPI(
    title="Cambodia EV Charging Recommendation API",
    description="API for EV charging demand prediction and location recommendations.",
    version="1.0.0"
)

# Allow Next.js frontend to communicate with FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Root endpoint
@app.get("/")
def root():
    return {
        "message": "Cambodia EV Charging API is running"
    }


# Health check
@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }


# Register API routes
app.include_router(
    stations.router,
    prefix="/api/stations",
    tags=["EV Stations"]
)

app.include_router(
    demand.router,
    prefix="/api/demand",
    tags=["Charging Demand"]
)

app.include_router(
    population.router,
    prefix="/api/population",
    tags=["Population"]
)

app.include_router(
    predictions.router,
    prefix="/api/predict",
    tags=["ML Predictions"]
)

app.include_router(
    recommendations.router,
    prefix="/api/recommendations",
    tags=["Recommendations"]
)
