
from fastapi import APIRouter, HTTPException
from fastapi.responses import JSONResponse
import json

from app.services.data_service import get_ev_stations

router = APIRouter()


@router.get("/")
def get_stations():

    try:
        stations = get_ev_stations()

        geojson = json.loads(stations.to_json())

        return {
            "total": len(stations),
            "data": geojson
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )
