const db = require('../Config/db');
const util = require('util');


const query = util.promisify(db.query).bind(db);

const AddWashliste = (req, res) => {
  const { userId, productId, nameProduit, prix } = req.body;

  if (!userId || !productId || !nameProduit || !prix) {
    return res.status(400).json({ error: 'Tous les champs sont requis.' });
  }

  const sql = `
    INSERT INTO WashListe (user_id, product_id, NameProduit, Prix)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [userId, productId, nameProduit, prix], (err, result) => {
    if (err) {
      console.error('Erreur SQL:', err);
      return res.status(500).json({ error: 'Erreur serveur lors de l\'insertion.' });
    }

    res.status(201).json({ message: 'Ajouté à la WashListe avec succès.', id: result.insertId });
  });
};
// const getWasById = async (req, res) => {
//   const userId = req.params.id;  // Récupère l'ID de l'URL

//   const sql = 'SELECT * FROM WashListe WHERE user_id = ?';  // Filtre les résultats par user_id

//   try {
//     const result = await query(sql, [userId]);

//     if (result.length === 0) {
//       return res.status(404).json({ message: 'Aucun élément trouvé pour cet utilisateur.' });
//     }

//     res.status(200).json(result);
//   } catch (err) {
//     console.error('Erreur lors de la récupération des articles de lavage:', err);
//     res.status(500).json({ error: 'Erreur serveur' });
//   }
// };
const getWasById = async (req, res) => {
  const userId = req.params.id;

  // On groupe par product_id pour éviter les doublons du même produit dans la liste
  const sql = `
    SELECT * 
    FROM WashListe 
    WHERE user_id = ? 
    GROUP BY product_id
  `;

  try {
    const result = await query(sql, [userId]);

    if (result.length === 0) {
      return res.status(404).json({ message: 'Aucun élément trouvé pour cet utilisateur.' });
    }

    res.status(200).json(result);
  } catch (err) {
    console.error('Erreur lors de la récupération des articles de lavage:', err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};


const getAllWashItems = (req, res) => {
  const sql = 'SELECT * FROM WashListe';

  db.query(sql, (err, result) => {
    if (err) {
      console.error('Erreur lors de la récupération des articles de lavage:', err);
      return res.status(500).json({ error: 'Erreur serveur' });
    }

    if (result.length === 0) {
      return res.status(404).json({ message: 'Aucun élément trouvé dans la wash list.' });
    }

    res.status(200).json(result);
  });
};
const deleteWashItem = async (req, res) => {
  const id = req.params.id;

  try {
    const sql = 'DELETE FROM WashListe WHERE id = ?';
    const result = await query(sql, [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Élément non trouvé.' });
    }

    res.status(200).json({ message: 'Élément supprimé avec succès.' });
  } catch (err) {
    console.error('Erreur lors de la suppression :', err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
};

module.exports = {
  AddWashliste ,
  getWasById ,
  getAllWashItems,
  deleteWashItem
};
