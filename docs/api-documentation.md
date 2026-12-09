
# Rideau Canal Monitoring API Documentation

## Overview

The REST API provides access to aggregated sensor data
stored in Azure Cosmos DB.

The backend is developed using Node.js, Express,
and the Azure Cosmos DB SDK.

## Base URL

Local development:

http://localhost:3000

## API Endpoints

### 1. Health Check

- Method: GET
- Endpoint: /api/health
- Description: Checks whether the backend server is running.
- Authentication: None

Example response (200 OK):

```json
{
  "status": "OK"
}
```

### 2. Retrieve Sensor Data

- Method: GET
- Endpoint: /api/sensors
- Description: Retrieves aggregated sensor readings from
  Cosmos DB, ordered by timestamp in descending order.
- Authentication: None

Example response (200 OK):

```json
[
  {
    "id": "Dow's Lake-2026-12-09T20:20:00.0000000Z",
    "location": "Dow's Lake",
    "timestamp": "2026-12-09T20:20:00.0000000Z",
    "avgIceThickness": 34.64,
    "minIceThickness": 30.21,
    "maxIceThickness": 39.30,
    "avgSurfaceTemperature": -4.99,
    "minSurfaceTemperature": -7.92,
    "maxSurfaceTemperature": -2.16,
    "maxSnowAccumulation": 9.14,
    "avgExternalTemperature": -6.77,
    "readingCount": 29,
    "safetyStatus": "Safe"
  }
]
```

The example values are rounded for readability.
The current API also returns Cosmos DB system metadata.

## Error Response

HTTP Status: 500 Internal Server Error

```json
{
  "error": "Failed to retrieve sensor data"
}
```

## Data Processing

Azure Stream Analytics aggregates sensor readings
using a five-minute tumbling window.

Processed data is stored in:

- Azure Cosmos DB for dashboard visualization.
- Azure Blob Storage for historical archiving.

## Real-Time Updates

The dashboard uses HTTP polling to retrieve updated
sensor data every 30 seconds.

Users can also refresh the data manually.

## Security

- Cosmos DB credentials are stored in environment variables.
- The backend uses a read-only Cosmos DB key.
- The .env file is excluded from GitHub.
- Database credentials are not exposed to the frontend.
- The REST endpoints currently have no client authentication.

## Disclaimer

All sensor readings and safety classifications are simulated
for educational purposes and must not be used to determine
actual skating safety.
