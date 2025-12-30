// controllers/skillController.js
const express = require("express");
const Skill = require("../models/skill");
const router = express.Router();

router.post("/create", async (req, res) => {
  try { const s = new Skill(req.body); await s.save(); res.status(201).json(s); }
  catch (e) { res.status(400).json({ message: e.message }); }
});

router.get("/all", async (_req, res) => {
  try { res.json(await Skill.find().sort({ createdAt: -1 })); }
  catch { res.status(500).json({ message: "Erreur serveur" }); }
});

router.get("/one/:id", async (req, res) => {
  try {
    const s = await Skill.findById(req.params.id);
    if (!s) return res.status(404).json({ message: "Skill non trouvé" });
    res.json(s);
  } catch { res.status(400).json({ message: "ID invalide" }); }
});

router.put("/edit/:id", async (req, res) => {
  try {
    const s = await Skill.findByIdAndUpdate(
      req.params.id, req.body, { new: true, runValidators: true }
    );
    if (!s) return res.status(404).json({ message: "Skill non trouvé" });
    res.json(s);
  } catch (e) { res.status(400).json({ message: e.message }); }
});

router.delete("/delete/:id", async (req, res) => {
  try {
    const d = await Skill.findByIdAndDelete(req.params.id);
    if (!d) return res.status(404).json({ message: "Skill non trouvé" });
    res.json({ message: "Skill supprimé" });
  } catch { res.status(400).json({ message: "ID invalide" }); }
});

module.exports = router;
