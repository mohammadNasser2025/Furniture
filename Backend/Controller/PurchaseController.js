const db = require('../Config/db');

// ➕ Ajouter un achat
const AddPurchase = (req, res) => {
  const { userId, items } = req.body;
  const parsedUserId = parseInt(userId, 10);

  if (!userId || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: 'Données invalides.' });
  }

  const values = items.map(item => [
    parsedUserId,
    item.product_id,
    item.NameProduit,
    item.Prix,
    item.quantity,
    item.Prix * item.quantity
  ]);

  const insertSql = `
    INSERT INTO purchased_items (user_id, product_id, NameProduit, Prix, quantity, total)
    VALUES ?
  `;

  db.query(insertSql, [values], (err, result) => {
    if (err) {
      console.error('❌ Erreur lors de l\'insertion :', err);
      return res.status(500).json({ message: 'Erreur serveur.' });
    }

    const deleteSql = `DELETE FROM cart_items WHERE user_id = ?`;

    db.query(deleteSql, [parsedUserId], (deleteErr) => {
      if (deleteErr) {
        console.error('❌ Erreur lors de la suppression du panier :', deleteErr);
        return res.status(500).json({ message: 'Achats enregistrés mais erreur lors du vidage du panier.' });
      }

      res.status(201).json({ message: '✅ Achats insérés et panier vidé avec succès.' });
    });
  });
};

// 🔢 Compter les achats d’un utilisateur
const CountPurchase = (req, res) => {
  const userId = req.params.userId;

  const sql = 'SELECT COUNT(*) AS count FROM purchased_items WHERE user_id = ?';
  db.query(sql, [userId], (err, result) => {
    if (err) {
      console.error('Erreur SQL :', err);
      return res.status(500).json({ message: 'Erreur lors de la récupération du nombre d\'achats' });
    }

    const countOrders = result[0].count;
    res.status(200).json({ countOrders });
  });
};

module.exports = { AddPurchase, CountPurchase };
