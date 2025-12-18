const express = require("express");
const app = express();

// Middleware pour analyser le corps des requêtes JSON
app.use(express.json());

// Middleware de validation combinée pour produit + âge
const validateProductAndAge = (req, res, next) => {
    const { name, price, age } = req.body;

    if (!name || typeof name !== "string") {
        const error = new Error("Le nom du produit est requis et doit être une chaîne.");
        error.status = 400;
        return next(error);
    }

    if (price === undefined || typeof price !== "number" || price < 0) {
        const error = new Error("Le prix est requis, doit être un nombre et ne peut pas être négatif.");
        error.status = 400;
        return next(error);
    }

    if (age === undefined || typeof age !== "number" || age < 0) {
        const error = new Error("L'âge est requis, doit être un nombre et ne peut pas être négatif.");
        error.status = 400;
        return next(error);
    }

    next(); // Données valides, passer à la route suivante
};

// Middleware de gestion des erreurs
const errorHandler = (err, req, res, next) => {
    console.error(err.stack);
    res.status(err.status || 500).json({
        message: err.message || "Une erreur est survenue sur le serveur."
    });
};

// Middleware pour gérer les erreurs de JSON mal formé
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({ message: "JSON mal formé" });
    }
    next(err);
});

// Route pour ajouter un produit
app.post("/add-product", validateProductAndAge, (req, res) => {
    const { name, price, age } = req.body;
    res.status(201).json({
        message: "Produit ajouté avec succès !",
        product: { name, price, age }
    });
});

// Middleware pour gérer les routes inconnues (404)
app.use((req, res) => {
    res.status(404).json({ message: "Route non trouvée" });
});

// Utiliser le middleware global de gestion des erreurs
app.use(errorHandler);

// Démarrage du serveur
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});
