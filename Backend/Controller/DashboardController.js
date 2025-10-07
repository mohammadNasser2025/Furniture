const db = require('../Config/db');

const getCountProduct = (req, res) => {
  const sql = 'SELECT COUNT(*) AS count FROM item';

  db.query(sql, (err, result) => {
    if (err) {
      console.error('Erreur SQL :', err);
      return res.status(500).json({ message: 'Erreur lors de la récupération du nombre de produits' });
    }

    const countProduct = result[0].count;
    res.status(200).json({ countProduct });
  });
};
const getCountUsers = (req , res) => {
    const sql = 'SELECT COUNT(*) AS count FROM users';
    db.query(sql, (err, result) => {
        if (err) {
          console.error('Erreur SQL :', err);
          return res.status(500).json({ message: 'Erreur lors de la récupération du nombre de utilisateur' });
        }
    
        const countUsers = result[0].count;
        res.status(200).json({ countUsers });
      });
};
const getCountOrder = (req,res) => {
  const sql = 'SELECT COUNT(*) AS count FROM purchased_items';
  db.query(sql, (err, result) => {
    if (err) {
      console.error('Erreur SQL :', err);
      return res.status(500).json({ message: 'Erreur lors de la récupération du nombre de utilisateur' });
    }

    const countOrders = result[0].count;
    res.status(200).json({ countOrders });
  });
};

module.exports = { getCountProduct ,
    getCountUsers,getCountOrder
};
