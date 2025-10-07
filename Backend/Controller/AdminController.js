const db = require('../Config/db');
const LoginAdmin = (req,res) => {
    const {UserName,password} = req.body;
    const sql = "SELECT * FROM admin WHERE UserName = ? And Password = ?";
    db.query(sql,[UserName,password],(err,results) => {
        if (err) return res.status(500).json({ message: "Erreur serveur" });

        if (results.length > 0) {
          res.status(200).json({ message: "Connexion réussie"});
        } else {
          res.status(401).json({ message: "User Name ou mot de passe incorrect"});
        };
    });
};
module.exports = {
    LoginAdmin
}