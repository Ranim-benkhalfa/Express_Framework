const express = require("express");
const app = express();

app.use(express.json());

// Middleware de validation d'email
const validateEmailMiddleware = (req, res, next) => {
  const email = req.body.email;
  if (!email) {
    return res.status(400).json({ error: "Email manquant" });
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: "Format d'email invalide" });
  }
  next();
};

app.post("/inscription", validateEmailMiddleware, (req, res) => {
  res.send("Email valide ! Compte créé.");
});

app.listen(3000, () => console.log("Serveur lancé sur port 3000"));
