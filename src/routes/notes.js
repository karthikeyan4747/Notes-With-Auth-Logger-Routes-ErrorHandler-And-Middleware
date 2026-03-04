const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth')
const  { getAllNotes , updateNote , createNote , deleteNote , getNoteById } = require('../controllers/notes')


router.get('/',getAllNotes)
router.get('/:id',getNoteById)


router.post('/',auth,createNote)
router.put('/:id',auth,updateNote)
router.delete('/:id',deleteNote)

module.exports = router