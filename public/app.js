
const locations = ["Dow's Lake", "Fifth Avenue", "NAC"];

const colors = {
    "Dow's Lake": "#16803c",
    "Fifth Avenue": "#e5a000",
    "NAC": "#c62828"
};

let iceChart;
let temperatureChart;
let loading = false;

// Format numbers
function formatNumber(value) {
    return value == null ? "--" : Number(value).toFixed(2);
}

// Retrieve data from REST API
async function loadData() {
    if (loading) return;
    loading = true;

    const status = document.getElementById("connection-status");

    try {
        const response = await fetch("/api/sensors");

        if (!response.ok) {
            throw new Error("Failed to retrieve data");
        }

        const data = await response.json();

        renderCards(data);
        renderTable(data);
        renderCharts(data);

        status.textContent = "Connected";
        status.style.color = "#16803c";

        document.getElementById("last-updated").textContent =
            "Last refreshed: " + new Date().toLocaleString();

    } catch (error) {
        console.error(error);

        status.textContent = "Connection Error";
        status.style.color = "#c62828";
    } finally {
        loading = false;
    }
}

// Display latest reading for each location
function renderCards(data) {
    const container = document.getElementById("sensor-cards");

    container.innerHTML = locations.map(location => {
        const sensor = data.find(item => item.location === location);

        if (!sensor) {
            return `
                <div class="sensor-card">
                    <h3>${location}</h3>
                    <p>No data available</p>
                </div>
            `;
        }

        const status = sensor.safetyStatus.toLowerCase();

        return `
            <div class="sensor-card ${status}">
                <h3>${location}</h3>

                <p class="status ${status}">
                    ${sensor.safetyStatus}
                </p>

                <p><strong>Average Ice Thickness:</strong>
                    ${formatNumber(sensor.avgIceThickness)} cm</p>

                <p><strong>Minimum Ice Thickness:</strong>
                    ${formatNumber(sensor.minIceThickness)} cm</p>

                <p><strong>Maximum Ice Thickness:</strong>
                    ${formatNumber(sensor.maxIceThickness)} cm</p>

                <p><strong>Surface Temperature:</strong>
                    ${formatNumber(sensor.avgSurfaceTemperature)} °C</p>

                <p><strong>Snow Accumulation:</strong>
                    ${formatNumber(sensor.maxSnowAccumulation)} cm</p>

                <p><strong>External Temperature:</strong>
                    ${formatNumber(sensor.avgExternalTemperature)} °C</p>

                <p><strong>Reading Count:</strong>
                    ${sensor.readingCount}</p>

                <p><strong>Timestamp:</strong>
                    ${new Date(sensor.timestamp).toLocaleString()}</p>
            </div>
        `;
    }).join("");
}

// Display recent historical records
function renderTable(data) {
    const table = document.getElementById("sensor-table");

    table.innerHTML = data.slice(0, 30).map(sensor => `
        <tr>
            <td>${sensor.location}</td>
            <td>${new Date(sensor.timestamp).toLocaleString()}</td>
            <td>${formatNumber(sensor.avgIceThickness)}</td>
            <td>${formatNumber(sensor.avgSurfaceTemperature)}</td>
            <td>${formatNumber(sensor.maxSnowAccumulation)}</td>
            <td>${formatNumber(sensor.avgExternalTemperature)}</td>
            <td>${sensor.readingCount}</td>
            <td>
                <span class="status ${sensor.safetyStatus.toLowerCase()}">
                    ${sensor.safetyStatus}
                </span>
            </td>
        </tr>
    `).join("");
}

// Generate historical charts
function renderCharts(data) {
    const oneHourAgo = Date.now() - 60 * 60 * 1000;

    const timestamps = [...new Set(
    data
        .filter(item => new Date(item.timestamp).getTime() >= oneHourAgo)
        .map(item => item.timestamp)
    )].sort();

    const labels = timestamps.map(timestamp =>
        new Date(timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        })
    );

    function createDatasets(field) {
        return locations.map(location => ({
            label: location,
            data: timestamps.map(timestamp => {
                const sensor = data.find(item =>
                    item.location === location &&
                    item.timestamp === timestamp
                );

                return sensor ? sensor[field] : null;
            }),
            borderColor: colors[location],
            backgroundColor: colors[location],
            tension: 0.3,
            fill: false
        }));
    }

    if (iceChart) iceChart.destroy();
    if (temperatureChart) temperatureChart.destroy();

    iceChart = new Chart(
        document.getElementById("ice-chart"),
        {
            type: "line",
            data: {
                labels,
                datasets: createDatasets("avgIceThickness")
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        title: {
                            display: true,
                            text: "Ice Thickness (cm)"
                        }
                    }
                }
            }
        }
    );

    temperatureChart = new Chart(
        document.getElementById("temperature-chart"),
        {
            type: "line",
            data: {
                labels,
                datasets: createDatasets("avgSurfaceTemperature")
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        title: {
                            display: true,
                            text: "Temperature (°C)"
                        }
                    }
                }
            }
        }
    );
}

// Manual refresh
document.getElementById("refresh-button")
    .addEventListener("click", loadData);

// Initial load
loadData();

// Automatic refresh every 30 seconds
setInterval(loadData, 30000);
