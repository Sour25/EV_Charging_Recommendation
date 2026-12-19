
from pathlib import Path

import joblib
import numpy as np
import pandas as pd

# Project paths
BASE_DIR = Path(__file__).resolve().parents[2]
MODEL_DIR = BASE_DIR / "app" / "models"

# Model files
MODEL_PATHS = {
    "svr": MODEL_DIR / "svr_model.pkl",
    "rf": MODEL_DIR / "rf_model.pkl",
    "ann": MODEL_DIR / "ann_model.keras",
}

SCALER_PATH = MODEL_DIR / "scaler.pkl"

# Exact feature order from training
FEATURES = [
    "hour",
    "day_of_week",
    "is_weekend",
    "month",
    "kwh_lag_1",
    "kwh_lag_24",
    "kwh_rolling_24",
]

# Cache loaded models
_models = {}
_scaler = None


def load_scaler():
    global _scaler

    if _scaler is None:
        if not SCALER_PATH.exists():
            raise FileNotFoundError(
                f"Scaler not found: {SCALER_PATH}"
            )

        _scaler = joblib.load(SCALER_PATH)

    return _scaler


def load_model(model_name: str):
    if model_name not in MODEL_PATHS:
        raise ValueError(
            f"Unsupported model: {model_name}"
        )

    if model_name not in _models:
        model_path = MODEL_PATHS[model_name]

        if not model_path.exists():
            raise FileNotFoundError(
                f"Model file not found: {model_path}"
            )

        if model_name in ["svr", "rf"]:
            _models[model_name] = joblib.load(model_path)

        elif model_name == "ann":
            from tensorflow.keras.models import load_model

            _models[model_name] = load_model(model_path)

    return _models[model_name]


def predict_demand(model_name: str, features: dict[str, float]):

    if model_name not in MODEL_PATHS:
        raise ValueError(
            f"Unsupported model: {model_name}"
        )

    # Validate missing features
    missing_features = [
        feature for feature in FEATURES
        if feature not in features
    ]

    if missing_features:
        raise ValueError(
            f"Missing features: {missing_features}"
        )

    # Validate feature values
    values = [features[name] for name in FEATURES]

    if not np.isfinite(values).all():
        raise ValueError(
            "All feature values must be finite numbers."
        )

    # Preserve the exact training feature order
    input_data = pd.DataFrame(
        [[float(features[name]) for name in FEATURES]],
        columns=FEATURES
    )

    # Load trained model
    model = load_model(model_name)

    # SVR and ANN require scaled features
    if model_name in ["svr", "ann"]:
        scaler = load_scaler()
        input_data = scaler.transform(input_data)

    # Generate prediction
    prediction = model.predict(input_data)

    predicted_demand = float(
        np.asarray(prediction).reshape(-1)[0]
    )

    return {
        "model": model_name,
        "predicted_demand_kwh": round(predicted_demand, 4)
    }
