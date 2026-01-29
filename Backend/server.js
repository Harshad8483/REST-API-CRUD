const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let complaints = [];
let id = 1;

// Create complaint
app.post("/api/complaints", (req, res) => {
  const complaint = {
    id: id++,
    name: req.body.name,          // ✅ ADD THIS LINE
    category: req.body.category,
    description: req.body.description,
    status: "Pending"
  };
  complaints.push(complaint);
  res.json(complaint);
});


// Get all complaints
app.get("/api/complaints", (req, res) => {
  res.json(complaints);
});

// Delete complaint
app.delete("/api/complaints/:id", (req, res) => {
  complaints = complaints.filter(c => c.id != req.params.id);
  res.json({ message: "Deleted" });
});

app.listen(3000, () => {
  console.log("Complaint API running on http://localhost:3000");
});
