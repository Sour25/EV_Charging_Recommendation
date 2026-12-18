
from fastapi import APIRouter, HTTPException, Query

from app.services.recommendation_service import (
    get_recommended_locations
)

router = APIRouter()


@router.get("/")
def get_recommendations(
    limit: int = Query(10, ge=1, le=100)
):

    try:
        return get_recommended_locations(limit)

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )
