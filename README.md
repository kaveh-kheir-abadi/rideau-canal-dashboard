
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

### Live Dashboard

https://rideau-canal-dashboard-kaveh-a8hydtbfecetbvb7.belgiumcentral-01.azurewebsites.net

### Azure App Service Configuration

| Setting | Value |
|---|---|
| App Service | rideau-canal-dashboard-kaveh |
| Resource Group | CST8916-FinalProject-RG |
| Region | Belgium Central |
| Operating System | Linux |
| Runtime | Node.js 24 LTS |
| Pricing Tier | Free F1 |
| Deployment | GitHub Actions |
| Authentication | User-assigned Managed Identity |

### Deployment Steps

1. Create an Azure App Service.
2. Select Linux and Node.js 24 LTS.
3. Configure the Free F1 pricing tier.
4. Add the Cosmos DB environment variables under
   Environment Variables > App Settings.
5. Open Deployment Center.
6. Select GitHub as the deployment source.
7. Select the dashboard repository and main branch.
8. Configure user-assigned identity authentication.
9. Save the configuration to generate the GitHub Actions workflow.
10. Verify that the Build and Deploy jobs succeed.
11. Open the Azure App Service URL and verify the dashboard.

### Environment Variables

- COSMOS_ENDPOINT
- COSMOS_KEY
- COSMOS_DATABASE
- COSMOS_CONTAINER

The Cosmos DB key must be kept confidential.
Azure App Service manages the application port.

### CI/CD Pipeline

GitHub Actions automatically builds, tests, and deploys
the application when changes are pushed to the main branch.

The pipeline performs JavaScript syntax checks using:

```bash
npm test
```

### Testing Results

- Local dashboard successfully tested.
- REST API successfully connected to Azure Cosmos DB.
- GitHub Actions build and deployment succeeded.
- Azure-hosted dashboard successfully displayed sensor data.
- End-to-end testing confirmed that newly generated sensor
  readings reached the deployed dashboard.

The sensor simulator and Stream Analytics job may be stopped
when not demonstrating the live pipeline to reduce costs.

The dashboard remains accessible and displays the most
recent stored readings.

## Troubleshooting

| Issue | Solution |
|---|---|
| npm install fails | Check Node.js installation and folder permissions |
| Cosmos DB connection error | Verify environment variables and database credentials |
| GitHub Actions test failure | Verify the npm test script and JavaScript syntax |
| Dashboard does not update | Check the simulator and Stream Analytics job status |
| No new aggregated data | Wait for the five-minute aggregation window |
| Azure application fails to start | Check npm start configuration and App Service logs |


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
