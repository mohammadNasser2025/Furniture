const db = require('../Config/db'); 

const registerUser = (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Tous les champs sont requis." });
    }

    const insertUserQuery = "INSERT INTO users (Nom, Email, Password) VALUES (?, ?, ?)";
    
    db.query(insertUserQuery, [name, email, password], (err, result) => {
      if (err) {
        console.error("Erreur d'insertion :", err);
        return res.status(500).json({ message: 'Erreur serveur lors de l\'insertion' });
      }

      res.status(201).json({ message: 'Utilisateur enregistré avec succès' });
    });

  } catch (error) {
    console.error("Erreur inattendue :", error);
    res.status(500).json({ message: 'Une erreur interne est survenue' });
  }
};

const loginUser = (req, res) => {
  const { email, password } = req.body;

  const query = "SELECT * FROM users WHERE Email = ? AND Password = ?";
  db.query(query, [email, password], (err, results) => {
    if (err) return res.status(500).json({ message: "Erreur serveur" });

    if (results.length > 0) {
      const userId = results[0].Id;
      res.status(200).json({ message: "Connexion réussie", userId });
    } else {
      res.status(401).json({ message: "Email ou mot de passe incorrect" });
    }
  });
};


module.exports = { registerUser ,
  loginUser
 };
