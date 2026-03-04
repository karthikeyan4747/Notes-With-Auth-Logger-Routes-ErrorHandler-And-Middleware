const express = require('express')
const logger = require('./src/middleware/logger')
const notesRouter = require('./src/routes/notes')
const errorHandler = require('./src/middleware/errorHandler')

const app = express()

app.use(express.json())
app.use(logger)

app.use('/api/notes',notesRouter)
app.use(errorHandler)

app.listen(3000,()=>{
    console.log('http://localhost:3000')
})