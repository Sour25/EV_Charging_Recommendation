
from fastapi import APIRouter, HTTPException, Query

from app.services.data_service import get_population

router = APIRouter()


@router.get("/")
def get_population_data(
    limit: int = Query(1000, ge=1, le=10000),
    offset: int = Query(0, ge=0)
):

    try:
        df = get_population()

        data = df.iloc[offset:offset + limit]

        return {
            "total": len(df),
            "returned": len(data),
            "data": data.to_dict(orient="records")
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )

@router.get("/summary")
def get_population_summary():
    try:
        df = get_population()

        return {
            "total_population": int(df["pop"].sum()),
            "total_grid_cells": len(df)
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))