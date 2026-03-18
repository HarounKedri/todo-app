const express = require('express')
const app = express()
app.use(express.json())

let todos = []
let id = 1

app.get('/',          (req, res) => res.json(todos))
app.post('/',         (req, res) => { const t = {id: id++, text: req.body.text, done: false}; todos.push(t); res.status(201).json(t) })
app.put('/:id',       (req, res) => { const t = todos.find(t => t.id == req.params.id); if(!t) return res.status(404).json({error:'not found'}); t.done = !t.done; res.json(t) })
app.delete('/:id',    (req, res) => { todos = todos.filter(t => t.id != req.params.id); res.json({ok:true}) })

app.listen(3000, () => console.log('todos running on :3000'))

