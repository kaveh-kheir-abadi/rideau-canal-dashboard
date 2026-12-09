
# Rideau Canal Monitoring Dashboard

## Project Overview

This project is a real-time monitoring dashboard for
simulated ice conditions along the Rideau Canal in Ottawa.

The dashboard displays processed sensor data from three
monitoring locations:

- Dow's Lake
- Fifth Avenue
- National Arts Centre (NAC)

## Architecture

```mermaid
flowchart TD
    A[Python Sensor Simulator] --> B[Azure IoT Hub]
    B --> C[Azure Stream Analytics]
    C --> D[Azure Cosmos DB]
    C --> E[Azure Blob Storage]
    D --> F[Node.js Express REST API]
    F --> G[Web Dashboard]
```

## Technologies Used

- Python
- Azure IoT Hub
- Azure Stream Analytics
- Azure Cosmos DB for NoSQL
- Azure Blob Storage
- Node.js
- Express.js
- HTML, CSS, and JavaScript
- Chart.js
- REST API

## Dashboard Features

- Current ice conditions for three monitoring locations
- Average, minimum, and maximum ice thickness
- Surface and external temperatures
- Maximum snow accumulation
- Color-coded safety classifications
- Historical ice thickness and temperature charts
- Recent aggregated sensor readings
- Automatic refresh every 30 seconds
- Manual refresh button
- Responsive layout

## Data Processing

Azure Stream Analytics processes incoming sensor data
using a five-minute tumbling window.

The aggregated results are stored in Azure Cosmos DB
and archived in Azure Blob Storage.

## Safety Classification

| Status | Conditions |
|--------|------------|
| Safe | Average ice thickness >= 30 cm and average surface temperature <= -2°C |
| Caution | Average ice thickness >= 25 cm and average surface temperature <= 0°C, when not classified as Safe |
| Unsafe | All other conditions |

These classifications are simulation rules for
educational purposes only.

## Local Installation

Clone the repository:

```bash
git clone https://github.com/kaveh-kheir-abadi/rideau-canal-dashboard.git
cd rideau-canal-dashboard
npm install
```

Create a `.env` file using `.env.example` as a template.

Configure the following environment variables:

```env
COSMOS_ENDPOINT=YOUR_COSMOS_ENDPOINT
COSMOS_KEY=YOUR_COSMOS_KEY
COSMOS_DATABASE=RideauCanalDB
COSMOS_CONTAINER=SensorAggregations
PORT=3000
```

Start the application:

```bash
node server.js
```

Open the dashboard:

http://localhost:3000

## REST API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/health | Server health check |
| GET | /api/sensors | Retrieve aggregated sensor data |

Detailed documentation:

[API Documentation](docs/api-documentation.md)

## Sensor Simulator Repository

https://github.com/kaveh-kheir-abadi/rideau-canal-sensor-simulation

## Azure Deployment

Pending deployment to Azure App Service.

## Security

- Environment variables protect database credentials.
- The dashboard uses a read-only Cosmos DB key.
- Sensitive credentials are excluded from GitHub.

## Disclaimer

This application uses simulated sensor data.
It must not be used to determine actual skating safety.

## Author

Kaveh Kheir Abadi

CST8916 - Remote Data and Real-Time Applications

Algonquin College - Fall 2026
