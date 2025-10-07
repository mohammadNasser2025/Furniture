const db = require('../Config/db')
const displayOrder = (req,res) => {
    const sql = 'SELECT * FROM purchased_items';
    db.query(sql,(err,result) =>{
        if(err){
            console.error('Erreur SQL : ',err);
            return res.status(500).json({message : 'Erreur lors de la recuperation des Commandes'});
        }
        res.status(200).json(result);
    });
};
const DeleteOrder = (req, res) => {
    const { id } = req.params;
    const sql = 'DELETE FROM cart_items WHERE id = ?';
  
    db.query(sql, [id], (err, result) => {
      if (err) {
        console.error('❌ Erreur SQL lors de la suppression :', err.sqlMessage || err.message);
        return res.status(500).json({
          message: 'Erreur SQL',
          sqlError: err.sqlMessage || err.message,
        });
      }
  
      if (result.affectedRows === 0) {
        console.log("ℹ️ Aucune commande trouvée avec cet ID.");
        return res.status(404).json({ message: 'Commande non trouvée' });
      }
  
      console.log("✅ Suppression réussie !");
      res.status(200).json({ message: 'Commande supprimée avec succès' });
    });
  };
module.exports = {displayOrder,DeleteOrder}