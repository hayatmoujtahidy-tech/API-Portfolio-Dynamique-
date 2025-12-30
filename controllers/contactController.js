// controllers/contactController.js
const express = require("express");
const Contact = require("../models/contact");
const router = express.Router();

// Visitor sends a message
router.post("/create", async (req, res) => {
  try { const c = new Contact(req.body); await c.save(); res.status(201).json(c); }
  catch (e) { res.status(400).json({ message: e.message }); }
});

// Owner lists messages (dashboard)
router.get("/all", async (_req, res) => {
  try { res.json(await Contact.find().sort({ createdAt: -1 })); }
  catch { res.status(500).json({ message: "Erreur serveur" }); }
});

// Mark as read
router.put("/edite/:id/read", async (req, res) => {
  try {
    const c = await Contact.findByIdAndUpdate(
      req.params.id, { read: true }, { new: true }
    );
    if (!c) return res.status(404).json({ message: "Message non trouvé" });
    res.json(c);
  } catch { res.status(400).json({ message: "ID invalide" }); }
});

// Delete message
router.delete("/delete/:id", async (req, res) => {
  try {
    const d = await Contact.findByIdAndDelete(req.params.id);
    if (!d) return res.status(404).json({ message: "Message non trouvé" });
    res.json({ message: "Message supprimé" });
  } catch { res.status(400).json({ message: "ID invalide" }); }
});

module.exports = router;
