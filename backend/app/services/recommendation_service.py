
from .data_service import get_population, get_ev_stations


def get_recommended_locations(limit: int = 10):

    population = get_population()
    stations = get_ev_stations()

    # Sort population grid by population density
    population = population.sort_values(
        by="pop",
        ascending=False
    )

    # Return the highest-population grid cells
    results = population.head(limit)

    return {
        "total": len(results),
        "recommendations": results.to_dict(orient="records"),
        "existing_stations": len(stations)
    }
