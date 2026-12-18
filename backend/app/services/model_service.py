
from pathlib import Path
import joblib
import pandas as pd

# Locate app/models directory
BASE_DIR = Path(__file__).resolve().parents[1]
MODEL_DIR = BASE_DIR / "models"

# Load trained models
svr_model = joblib.load(MODEL_DIR / "svr_model.pkl")
rf_model = joblib.load(MODEL_DIR / "rf_model.pkl")


def predict_demand(model_name: str, features: dict):

    feature_order = [
        "hour",
        "day_of_week",
        "month"
    ]

    models = {
        "svr": svr_model,
        "rf": rf_model
    }

    if model_name not in models:
        raise ValueError("Unsupported model. Use svr or rf.")

    missing = [
        col for col in feature_order
        if col not in features
    ]

    if missing:
        raise ValueError(f"Missing features: {missing}")

    input_data = pd.DataFrame(
        [[features[col] for col in feature_order]],
        columns=feature_order
    )

    prediction = models[model_name].predict(input_data)

    return {
        "model": model_name,
        "predicted_demand": float(prediction[0])
    }
