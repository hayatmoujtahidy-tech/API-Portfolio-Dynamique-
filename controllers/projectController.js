// controllers/projectController.js
const express = require("express");
const Project = require("../models/project");
const router = express.Router();

router.post("/create", async (req, res) => {
  try { const p = new Project(req.body); await p.save(); res.status(201).json(p); }
  catch (e) { res.status(400).json({ message: e.message }); }
});

router.get("/all", async (_req, res) => {
  try { res.json(await Project.find().sort({ createdAt: -1 })); }
  catch { res.status(500).json({ message: "Erreur serveur" }); }
});

router.get("/one/:id", async (req, res) => {
  try {
    const p = await Project.findById(req.params.id);
    if (!p) return res.status(404).json({ message: "Project non trouvé" });
    res.json(p);
  } catch { res.status(400).json({ message: "ID invalide" }); }
});

router.put("/edite/:id", async (req, res) => {
  try {
    const p = await Project.findByIdAndUpdate(
      req.params.id, req.body, { new: true, runValidators: true }
    );
    if (!p) return res.status(404).json({ message: "Project non trouvé" });
    res.json(p);
  } catch (e) { res.status(400).json({ message: e.message }); }
});

router.delete("/delete/:id", async (req, res) => {
  try {
    const d = await Project.findByIdAndDelete(req.params.id);
    if (!d) return res.status(404).json({ message: "Project non trouvé" });
    res.json({ message: "Project supprimé" });
  } catch { res.status(400).json({ message: "ID invalide" }); }
});

module.exports = router;
