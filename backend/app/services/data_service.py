
from pathlib import Path
import pandas as pd
import geopandas as gpd

# Project root directory
BASE_DIR = Path(__file__).resolve().parents[3]

DATA_DIR = BASE_DIR / "dataset" / "processed"


def get_ev_stations():
    file_path = DATA_DIR / "ev_stations.gpkg"

    if not file_path.exists():
        raise FileNotFoundError("EV station dataset not found")

    gdf = gpd.read_file(file_path)

    # Convert geographic data to GeoJSON
    gdf = gdf.to_crs("EPSG:4326")

    return gdf


def get_hourly_demand():
    file_path = DATA_DIR / "hourly_demand.csv"

    if not file_path.exists():
        raise FileNotFoundError("Hourly demand dataset not found")

    df = pd.read_csv(file_path)

    return df


def get_population():
    file_path = DATA_DIR / "population_grid_1km.csv"

    if not file_path.exists():
        raise FileNotFoundError("Population dataset not found")

    df = pd.read_csv(file_path)

    return df


def get_model_comparison():
    file_path = DATA_DIR / "model_comparison.csv"

    if not file_path.exists():
        raise FileNotFoundError("Model comparison dataset not found")

    return pd.read_csv(file_path)
