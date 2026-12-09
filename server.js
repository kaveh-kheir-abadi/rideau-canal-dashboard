
require("dotenv").config();

const express = require("express");
const { CosmosClient } = require("@azure/cosmos");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Cosmos DB connection
const client = new CosmosClient({
    endpoint: process.env.COSMOS_ENDPOINT,
    key: process.env.COSMOS_KEY
});

const container = client
    .database(process.env.COSMOS_DATABASE)
    .container(process.env.COSMOS_CONTAINER);

// Serve frontend files
app.use(express.static(path.join(__dirname, "public")));

// Get sensor data
app.get("/api/sensors", async (req, res) => {
    try {
        const query = `
            SELECT * FROM c
            ORDER BY c.timestamp DESC
        `;

        const { resources } = await container.items
            .query(query)
            .fetchAll();

        res.json(resources);
    } catch (error) {
        console.error("Cosmos DB error:", error.message);
        res.status(500).json({
            error: "Failed to retrieve sensor data"
        });
    }
});

// Health check
app.get("/api/health", (req, res) => {
    res.json({ status: "OK" });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
