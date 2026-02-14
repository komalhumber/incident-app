const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let incidents = [];

app.get("/", (req, res) => {
  res.send("API is running");
});

app.get("/incidents", (req, res) => {
  res.json(incidents);
});

app.get("/incidents/:id", (req, res) => {
  const incident = incidents.find(i => i.id === req.params.id);
  if (!incident) return res.status(404).json({ message: "Not found" });
  res.json(incident);
});

app.post("/incidents", (req, res) => {
  const newIncident = req.body;
  incidents.push(newIncident);
  res.status(201).json(newIncident);
});

app.patch("/incidents/:id", (req, res) => {
  const incident = incidents.find(i => i.id === req.params.id);
  if (!incident) return res.status(404).json({ message: "Not found" });

  incident.status = req.body.status;
  res.json(incident);
});

const multer = require("multer");
const csv = require("csv-parser");
const fs = require("fs");

const upload = multer({ dest: "uploads/" });

app.post("/upload", upload.single("file"), (req, res) => {
  const results = [];

  fs.createReadStream(req.file.path)
    .pipe(csv())
    .on("data", (data) => {
      incidents.push({
        id: Date.now().toString(),
        title: data.title,
        description: data.description,
        status: data.status || "OPEN"
      });
    })
    .on("end", () => {
      fs.unlinkSync(req.file.path);
      res.json({ message: "CSV uploaded successfully" });
    });
});


app.listen(5000, () => {
  console.log("Server running on port 5000");
});
