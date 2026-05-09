const express = require('express')
const app = express()
app.use(express.json())
const notes = []

app.get('/health', (req, res) => res.json({ status: 'ok' }))
app.get('/notes', (req, res) => res.json(notes))
app.post('/notes', (req, res) => {
  const note = { id: Date.now(), text: req.body.text }
  notes.push(note)
  res.status(201).json(note)
})
module.exports = app
