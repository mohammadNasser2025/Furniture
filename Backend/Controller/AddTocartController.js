const db = require('../Config/db');

const AddToCart = (req, res) => {
  console.log('Reçu depuis le frontend :', req.body);
  const { userId, productId, quantity, nameProduit, prix } = req.body;

  if (!userId || !productId || !quantity || !nameProduit || !prix) {
    return res.status(400).json({ message: "Champs manquants" });
  }

  const query = `
    INSERT INTO cart_items (user_id, product_id, quantity, NameProduit, Prix)
    VALUES (?, ?, ?, ?, ?)
  `;
  db.query(query, [userId, productId, quantity, nameProduit, prix], (err, result) => {
    if (err) {
      console.error("Erreur lors de l'ajout au panier:", err);
      return res.status(500).json({ message: "Erreur serveur" });
    }
    res.status(200).json({ message: "Produit ajouté au panier" });
  });
};
const displayCartById = (req, res) => {
  const userId = req.params.userId;
  
  const sql = `
    SELECT 
      product_id, 
      NameProduit, 
      Prix, 
      SUM(quantity) AS quantity, 
      user_id
    FROM cart_items
    WHERE user_id = ?
    GROUP BY product_id, NameProduit, Prix, user_id
  `;

  db.query(sql, [userId], (err, result) => {
    if (err) {
      console.error("Erreur lors de la récupération des articles du panier:", err);
      return res.status(500).json({ message: "Erreur serveur" });
    }

    if (result.length === 0) {
      return res.status(404).json({ message: "Panier vide" });
    }

    res.status(200).json(result);
  });
};

const DeleteItemToCart = (req, res) => {
  const userId = req.params.userId;
  const itemId = req.params.itemId;
  const sql = 'DELETE FROM cart_items WHERE user_id = ? AND product_id = ?';
  db.query(sql, [userId, itemId], (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Erreur suppression" });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Article introuvable" });
    }
    res.status(200).json({ message: "Article supprimé" });
  });
};
module.exports = { AddToCart , displayCartById, DeleteItemToCart };
