const express = require("express");
const app = express();

// Sample local data (in-memory array)
const products = [
  { id: 1, name: "Laptop", price: 1200 },
  { id: 2, name: "Headphones", price: 150 },
  { id: 3, name: "Keyboard", price: 80 },
];

// Root route
app.get("/", (req, res) => {
  res.send("Welcome to the Express + Vercel demo API!");
});

// /products route
app.get("/products", (req, res) => {
  res.json(products);
});

// Export the app for Vercel
module.exports = app;
