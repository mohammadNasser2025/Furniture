const db = require('../Config/db');

exports.addToCart = (req, res) => {
  const { user_id, product_id, product_name, product_price, quantity } = req.body;

  const sql = `
    INSERT INTO cart_items (user_id, product_id, product_name, product_price, quantity)
    VALUES (?, ?, ?, ?, ?)`;

  db.query(sql, [user_id, product_id, product_name, product_price, quantity], (err, result) => {
    if (err) {
      console.error('Erreur lors de l\'insertion dans cart_items :', err);
      return res.status(500).json({ error: 'Erreur serveur' });
    }
    res.status(200).json({ message: 'Produit ajouté au panier avec succès' });
  });
};
