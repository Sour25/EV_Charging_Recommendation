### EV Charging Demand Prediction and Station Location Recommendation in Cambodia

## 1. Project Overview
Our machine learning project that explores
electric vehicle (EV) charging demand and potential locations for future
EV charging stations in Cambodia.

The project applies machine learning techniques to analyze EV charging
patterns and predict hourly energy consumption. It also uses geographic
data to identify potential locations for new charging stations based on
population distribution, accessibility, and existing charging
infrastructure.

The project combines data analysis, machine learning, geographic
analysis, and web application development into one system.

## 2. Project Objectives

-   Analyze EV charging station locations and charging session data.
-   Explore population distribution and geographic information in
    Cambodia.
-   Develop machine learning models to predict hourly EV charging energy
    consumption.
-   Compare the performance of different machine learning models.
-   Identify potential locations for future EV charging stations.
-   Develop a web application to visualize data, predictions, and
    location recommendations.

## 3. Technologies Used

  Category               Technologies
  ---------------------- -------------------------------
  Programming Language   Python, TypeScript
  Machine Learning       Scikit-learn, TensorFlow
  Data Analysis          Pandas, NumPy
  Geospatial Analysis    GeoPandas
  Backend                FastAPI
  Frontend               Next.js, Tailwind CSS
  Visualization          Matplotlib, Seaborn
  Development Tools      Jupyter Notebook, Git, GitHub

## 4. Machine Learning Models

Three machine learning models were developed and evaluated for hourly EV
charging energy consumption prediction:

-   **Support Vector Regression (SVR)**
-   **Random Forest Regressor**
-   **Artificial Neural Network (ANN)**

The models were evaluated using:

-   Mean Absolute Error (MAE)
-   Root Mean Squared Error (RMSE)
-   R-squared (R²)

Random Forest achieved the best overall performance among the three
models in the experiments.

> **Note:** The charging session dataset used for model development
> comes from California. Therefore, the prediction results are
> experimental and have not been validated using actual Cambodian EV
> charging session data.

## 5. Project Structure

The following is the expected high-level repository structure. Update
folder and file names to match the actual repository.

``` text
EV_Charging_Recommendation/
│
├── notebooks/
│   ├── 01_Data_Exploration.ipynb
│   ├── 02_Data_Preprocessing.ipynb
│   ├── 03_Model_Training.ipynb
│   └── 04_Location_Recommendation.ipynb
│
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   └── ...
│   ├── models/
│   ├── data/
│   └── requirements.txt
│
├── frontend/
│   ├── app/
│   ├── components/
│   ├── services/
│   └── package.json
│
├── README.md
└── .gitignore
```

## 6. Dataset

This project uses several datasets for machine learning and geographic
analysis.

  -----------------------------------------------------------------------
  Dataset                             Description
  ----------------------------------- -----------------------------------
  EV Charging Stations                Existing EV charging station
                                      locations in Cambodia.

  EV Charging Sessions                Charging session records used for
                                      demand analysis and model
                                      development.

  Population Dataset                  Population distribution data used
                                      to evaluate potential charging
                                      station locations.

  OpenStreetMap Data                  Geographic information used for
                                      location and accessibility
                                      analysis.
  -----------------------------------------------------------------------

### Dataset Sources

- **ACN-Data (EV Charging Sessions):**  
  https://ev.caltech.edu/dataset

- **Global Human Settlement Layer (GHSL):**  
  https://human-settlement.emergency.copernicus.eu/

- **OpenStreetMap (OSM):**  
  https://www.openstreetmap.org/

- **Cambodia EV Charging Stations (2025):**  
  https://data.mef.gov.kh/datasets/pd_67b6d073cb47dc00012464a6

### Processed Datasets

The project also uses processed datasets generated during preprocessing and GIS analysis. These include:

- Hourly EV charging demand data
- Cleaned Cambodia EV charging station data
- Processed population grid data
- Processed road and POI data
- Model training and testing datasets

Processed datasets are included in the repository when licensing and file-size restrictions permit. Otherwise, follow the instructions to download the original datasets and generate the processed files.

**Important:** Make sure all required datasets are available before running the notebooks or application.

## 7. Installation and Setup

### Prerequisites

Install the following software:

-   Python 3.10 or later, subject to compatibility with the project
    dependencies.
-   Node.js and npm.
-   Git.
-   Jupyter Notebook or JupyterLab.

### 7.1 Clone the Repository

Replace the placeholder with the actual GitHub repository URL.

``` bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd EV_Charging_Recommendation
```

### 7.2 Backend Setup

Navigate to the backend directory:

``` bash
cd backend
```

Create a virtual environment:

``` bash
python -m venv venv
```

Activate it on Windows PowerShell:

``` powershell
.\venv\Scripts\Activate.ps1
```

On macOS/Linux:

``` bash
source venv/bin/activate
```

Install the Python dependencies:

``` bash
pip install -r requirements.txt
```

Start the FastAPI backend:

``` bash
python -m uvicorn app.main:app --reload
```

The backend will be available at:

-   API: http://127.0.0.1:8000
-   API documentation: http://127.0.0.1:8000/docs

### 7.3 Frontend Setup

Open a second terminal and navigate to the frontend directory from the
repository root:

``` bash
cd frontend
```

Install the dependencies:

``` bash
npm install
```

Start the development server:

``` bash
npm run dev
```

Open the application:

http://localhost:3000

## 8. API Endpoints

The backend provides the following API endpoints:

  -----------------------------------------------------------------------
  Endpoint                            Description
  ----------------------------------- -----------------------------------
  `/api/stations`                     Retrieves EV charging station
                                      information.

  `/api/population/summary`           Retrieves population statistics.

  `/api/demand/summary`               Retrieves charging demand
                                      summaries.

  `/api/demand/hourly`                Retrieves hourly charging demand
                                      data.

  `/api/predict/`                     Generates hourly energy consumption
                                      predictions.

  `/api/recommendations/`             Retrieves potential EV charging
                                      station locations.
  -----------------------------------------------------------------------

## 9. Trained Models

The trained machine learning models are used by the backend to generate
predictions.

  -----------------------------------------------------------------------
  Model File                          Description
  ----------------------------------- -----------------------------------
  `rf_model.pkl`                      Trained Random Forest model.

  `svr_model.pkl`                     Trained Support Vector Regression
                                      model.

  `ann_model.keras`                   Trained Artificial Neural Network
                                      model.

  `scaler.pkl`                        StandardScaler used for SVR and ANN
                                      input preprocessing.
  -----------------------------------------------------------------------

Include these files in the repository if their sizes permit. If they are
not included, provide instructions for generating or downloading them.
The model files and scaler must be available at the paths expected by
the backend.

## 10. Running the Jupyter Notebooks

Run the notebooks in the following order to reproduce the data analysis
and machine learning workflow:

1.  **Data Exploration:** Explore the datasets and understand their
    structure and quality.
2.  **Data Preprocessing:** Clean the data and prepare features for
    machine learning.
3.  **Model Training:** Train and evaluate the machine learning models.
4.  **Location Recommendation:** Analyze geographic data to identify
    potential EV charging station locations.

Install Jupyter Notebook if it is not already installed:

``` bash
pip install notebook
```

Start Jupyter Notebook:

``` bash
jupyter notebook
```

Open the notebooks from the `notebooks/` directory. Ensure that the
required datasets and dependencies are available before executing them.

## 11. Limitations

-   The EV charging session dataset represents charging activities in
    California rather than Cambodia.
-   The machine learning results have not been validated using actual
    Cambodian EV charging session data.
-   The available EV charging station and geographic datasets may not
    represent all locations in Cambodia.
-   The recommended locations are potential candidates based on
    geographic suitability analysis, not confirmed construction sites.

## 12. Contributors

This project was developed as part of the Machine Learning course.

**Team Members:**

-   \[Sokha Lida\]
-   \[Sry Kimsour\]

## 13. Acknowledgment

We would like to express our gratitude to our course instructor for
providing the knowledge and guidance throughout the Machine Learning
course. We also acknowledge the open-source communities and data
providers whose resources supported the development of this project.

------------------------------------------------------------------------

**Project:**  EV Charging Demand Prediction and Station Location Recommendation in Cambodia
**Course:** Machine Learning