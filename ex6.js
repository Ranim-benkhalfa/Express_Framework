const express = require("express");
const app = express();

//-----------------------------------------------
// 1. Middleware intégré pour lire le JSON
//-----------------------------------------------
app.use(express.json());



//-----------------------------------------------
// 3. Middleware de validation d'email
//-----------------------------------------------
const validateEmailMiddleware = (req, res, next) => {
  const email = req.body.email;

  if (!email) {
    // Création d'une erreur personnalisée
    const err = new Error("Email manquant");
    err.statusCode = 400;
    return next(err);
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    const err = new Error("Format d'email invalide");
    err.statusCode = 400;
    return next(err);
  }

  next(); // Email valide → continuer
};



// Route test qui utilise le middleware de validation d'email
app.post("/inscription", validateEmailMiddleware, (req, res) => {
  res.json({
    success: true,
    message: "Email valide ! Inscription réussie.",
  });
});

// Route qui génère volontairement une erreur
app.get("/erreur", (req, res, next) => {
  const err = new Error("Erreur volontaire !");
  err.statusCode = 500;
  next(err);
});

//-----------------------------------------------
// 5. Middleware de gestion des erreurs (doit être le dernier)
//-----------------------------------------------
const errorMiddleware = (err, req, res, next) => {
  console.error("Erreur interceptée :", err.message);

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Une erreur interne est survenue",
  });
};

app.use(errorMiddleware);


app.listen(3000, () => {
  console.log("Serveur démarré sur le port 3000");
});
