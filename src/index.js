const express = require("express");
const cors = require("cors");
const properties = require("./data/properties");

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS for all routes, restricted to localhost:3000
const corsOptions = {
  origin: "http://localhost:3000",
  credentials: true,
  optionsSuccessStatus: 204,
};
app.use(cors(corsOptions));
// Handle preflight requests explicitly
app.options("*", cors(corsOptions));

app.get("/", (req, res) => {
  res.send("Hello World");
});

// GET /properties?address=<search>&page=<page>&limit=<limit>
app.get("/properties", (req, res) => {
  const { address = "", page = "1", limit = "10" } = req.query;

  const pageNumber = Math.max(parseInt(page, 10) || 1, 1);
  const limitNumber = Math.max(parseInt(limit, 10) || 10, 1);

  // Filter by address substring (case-insensitive)
  const filtered = properties.filter((property) =>
    property.address.toLowerCase().includes(address.toLowerCase())
  );

  const total = filtered.length;
  const totalPages = Math.ceil(total / limitNumber) || 1;
  const startIndex = (pageNumber - 1) * limitNumber;
  const paginatedData = filtered.slice(startIndex, startIndex + limitNumber);

  res.json({
    data: paginatedData,
    page: pageNumber,
    limit: limitNumber,
    total,
    totalPages,
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

module.exports = app;
