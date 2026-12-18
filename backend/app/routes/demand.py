
from fastapi import APIRouter, HTTPException, Query

from app.services.data_service import get_hourly_demand

router = APIRouter()


@router.get("/hourly")
def get_hourly_data(limit: int = Query(100, ge=1, le=10000)):

    try:
        df = get_hourly_demand()

        data = df.tail(limit)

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
def get_demand_summary():
    try:
        df = get_hourly_demand()

        return {
            "total_sessions": int(df["sessions"].sum()),
            "total_energy_kwh": float(df["kwh"].sum()),
            "total_hours": len(df)
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))