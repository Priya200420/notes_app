const express = require('express');
const router = express.Router();
const db = require('../config/couchdb');
//get
router.get('/alluser', async (req, res) => {
  try {
    const result = await db.list({ include_docs: true });
    res.json(result.rows.map(r => r.doc));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
//post 
router.post('/', async (req, res) => {
  try {
    const note = {
      title: req.body.title,
      content: req.body.content,
      createdAt: new Date().toISOString()
    };
    const response = await db.insert(note);
    res.status(201).json(response);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
//put
router.put('/update/:id', async (req, res) => {
  try {
    const doc = await db.get(req.params.id);
    doc.title = req.body.title ?? doc.title;
    doc.content = req.body.content ?? doc.content;
    doc.updatedAt = new Date().toISOString();
    const response = await db.insert(doc);
    res.json(response);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
//delete
router.delete('/:id', async (req, res) => {
  try {
    const doc = await db.get(req.params.id);
    await db.destroy(doc._id, doc._rev);
    res.json({ message: 'Note deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
