
# Rideau Canal Monitoring API Documentation

## 1. Overview

The REST API provides access to aggregated sensor data
stored in Azure Cosmos DB.

The backend is developed using Node.js, Express,
and the Azure Cosmos DB SDK.

## 2. Base URL

### Local Development

http://localhost:3000

### Azure Production

https://rideau-canal-dashboard-kaveh-a8hydtbfecetbvb7.belgiumcentral-01.azurewebsites.net

## 3. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/health | Check backend server status |
| GET | /api/sensors | Retrieve aggregated sensor data |

### 3.1 Health Check

- Method: GET
- Endpoint: /api/health
- Authentication: None
- Description: Checks whether the backend server is running.

Example request:

```bash
curl https://rideau-canal-dashboard-kaveh-a8hydtbfecetbvb7.belgiumcentral-01.azurewebsites.net/api/health
```

Example response (200 OK):

```json
{
  "status": "OK"
}
```

This endpoint checks server availability, not database connectivity.

### 3.2 Retrieve Sensor Data

- Method: GET
- Endpoint: /api/sensors
- Authentication: None
- Description: Retrieves aggregated sensor readings from
  Azure Cosmos DB, ordered by timestamp in descending order.

Example request:

```bash
curl https://rideau-canal-dashboard-kaveh-a8hydtbfecetbvb7.belgiumcentral-01.azurewebsites.net/api/sensors
```

Example response (200 OK):

```json
[
  {
    "id": "Dow's Lake-2026-12-09T22:15:00.0000000Z",
    "location": "Dow's Lake",
    "timestamp": "2026-12-09T22:15:00.0000000Z",
    "avgIceThickness": 34.88,
    "minIceThickness": 30.06,
    "maxIceThickness": 39.89,
    "avgSurfaceTemperature": -5.02,
    "minSurfaceTemperature": -7.92,
    "maxSurfaceTemperature": -2.16,
    "maxSnowAccumulation": 9.66,
    "avgExternalTemperature": -6.06,
    "readingCount": 29,
    "safetyStatus": "Safe"
  }
]
```

The response above is illustrative.
The actual API also returns Cosmos DB system metadata.

## 4. Response Fields

| Field | Description |
|---|---|
| id | Unique document identifier |
| location | Sensor monitoring location |
| timestamp | Aggregation window timestamp in UTC |
| avgIceThickness | Average ice thickness in cm |
| minIceThickness | Minimum ice thickness in cm |
| maxIceThickness | Maximum ice thickness in cm |
| avgSurfaceTemperature | Average surface temperature in Celsius |
| minSurfaceTemperature | Minimum surface temperature in Celsius |
| maxSurfaceTemperature | Maximum surface temperature in Celsius |
| maxSnowAccumulation | Maximum snow accumulation in cm |
| avgExternalTemperature | Average external temperature in Celsius |
| readingCount | Number of readings in the aggregation window |
| safetyStatus | Safe, Caution, or Unsafe |

## 5. HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 OK | Request completed successfully |
| 500 Internal Server Error | Failed to retrieve sensor data |

Example error response:

```json
{
  "error": "Failed to retrieve sensor data"
}
```

## 6. Data Processing

Azure Stream Analytics aggregates incoming sensor readings
using five-minute tumbling windows.

Processed data is stored in:

- Azure Cosmos DB for dashboard visualization.
- Azure Blob Storage for historical archiving.

## 7. Real-Time Updates

The dashboard uses HTTP polling to retrieve updated
sensor data every 30 seconds.

Users can also refresh the data manually.

New aggregated readings become available after each
five-minute processing window.

When the simulator or Stream Analytics job is stopped,
the API continues to return previously stored data.

## 8. Security

- Cosmos DB credentials are stored in environment variables.
- The backend uses a read-only Cosmos DB key.
- The .env file is excluded from GitHub.
- Database credentials are not exposed to the frontend.
- The deployed application uses HTTPS.

## 9. Deployment

The REST API is hosted on Azure App Service.

- Runtime: Node.js 24 LTS
- Operating System: Linux
- Pricing Tier: Free F1
- Region: Belgium Central
- CI/CD: GitHub Actions
- Deployment Authentication: User-assigned managed identity

## 10. Current Limitations

- API endpoints do not require client authentication.
- Pagination and query filters are not implemented.
- The health endpoint does not verify database connectivity.
- New readings depend on the simulator and Stream Analytics
  job being active.

## 11. Disclaimer

All sensor readings and safety classifications are simulated
for educational purposes and must not be used to determine
actual skating safety.

## Author

Kaveh Kheir Abadi

CST8916 - Remote Data and Real-Time Applications

Algonquin College - Fall 2026
