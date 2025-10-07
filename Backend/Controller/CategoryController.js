const db = require('../Config/db');
const addCategory = (req, res) => {
    const {name} = req.body;
    if(!name){
        return res.status(400).json({message:'Le nom de la categorie et requis'});
    }
    const sql = 'INSERT INTO Categorie (Categorie) VALUES (?)';
    db.query(sql,[name],(err, result)=> {
        if(err){
            console.error('Erreur SQL : ',err);
            return res.status(500).json({message: 'Erreur lors de l"insertion'});
        }
        res.status(201).json({message:'categorie ajoutee avec succes',id :result.insertId});
    });
};
const getCategory = (req,res) => {
    const sql = '   select  * from Categorie';
    db.query(sql,(err,result) =>{
        if(err){
            console.error('Erreur SQL :',err);
            return res.status(500).json({message: 'Erreur lors de la recuperation des produits'});
        }
        res.status(200).json(result);
    });
};
const DeleteCategory = (req,res) => {
    const {id} = req.params;
    const sql = 'DELETE FROM Categorie WHERE Id = ?';
    db.query(sql,[id],(err,result) => {
        if(err) {
            console.error('Erreur SQL : ',err);
            return res.status(500).json({message:'Erreur de suppression'});
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Catégorie non trouvée' });
        }
        res.status(200).json({ message: 'Catégorie supprimée avec succès' });
    });
};
const DisplayCategoryById = (req,res) => {
    const {id} = req.params;
    const sql = 'SELECT * FROM Categorie WHERE id = ?';
    db.query(sql,[id],(err,result) => {
        if (err) {
            console.error('Erreur SQL :', err);
            return res.status(500).json({ message: 'Erreur serveur' });
          }
      
          if (result.length === 0) {
            return res.status(404).json({ message: 'Catégorie non trouvée' });
          }
      
          res.status(200).json(result[0]);
    })
}
const UpdateCategory = (req,res) => {
    const {id} = req.params;
    const {name} = req.body;
    if (!name) {
        return res.status(400).json({ message: 'Le nom de la catégorie est requis.' });
      }
    const sql = 'UPDATE Categorie SET Categorie = ? WHERE Id = ?'
    db.query(sql,[name,id],(err,result) => {
        if (err) {
            console.error('Erreur SQL :', err);
            return res.status(500).json({ message: 'Erreur lors de la mise à jour.' });
          }
      
          if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Catégorie non trouvée.' });
          }
      
          res.status(200).json({ message: 'Catégorie mise à jour avec succès.' });
    })
}
module.exports = {addCategory,
    getCategory,
    DeleteCategory,
    DisplayCategoryById,
    UpdateCategory
}