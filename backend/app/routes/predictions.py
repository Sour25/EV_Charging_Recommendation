
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Literal

from app.services.model_service import predict_demand

router = APIRouter()


class PredictionRequest(BaseModel):
    model: Literal["svr", "rf", "ann"]
    features: dict[str, float]


@router.post("/")
def predict(request: PredictionRequest):
    try:
        result = predict_demand(
            model_name=request.model,
            features=request.features
        )

        return result

    except ValueError as e:
        raise HTTPException(
            status_code=400,
            detail=str(e)
        )

    except FileNotFoundError as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )
