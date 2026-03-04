const notes = []

const getAllNotes = (req,res) => {
    res.json(notes)
}

const getNoteById = (req,res) => {
    const note = notes.find(n => n.id === Number(req.params.id))
    if(!note){
        return res.status(404).json({message:"Note Not Found"})
    }
    res.json(note)
}

const createNote = (req,res) => {
    if(!req.body.title || !req.body.content){
        res.status(400).json({message:"Title and content are required"})
    }

     const note = {
            id:notes.length + 1,
            title:req.body.title,
            content:req.body.content,
            created_at: new Date().toISOString()
        }
        notes.push(note)
        res.status(201).json(note)
}

const updateNote = (req,res) => {
    const note = notes.find(n => n.id === Number(req.params.id))
    if(!note){
        return res.status(404).json({message:"No notes found at given ID"})
    }
    note.title = req.body.title
    note.content = req.body.content
    res.json(note)
}


const deleteNote = (req,res) =>{
    const noteIndex = notes.findIndex(n => n.id === Number(req.params.id))
    if(noteIndex === -1 ){
        return res.status(404).json({message:"No notes found at given ID"})
    }
    notes.splice(noteIndex,1)
    res.status(204).send()
}

module.exports = { getAllNotes , updateNote , createNote , deleteNote , getNoteById }