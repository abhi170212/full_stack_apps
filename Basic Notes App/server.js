const express = require('express');
const mongoose = require('mongoose');
const bodyparser = require('body-parser');
const path = require('path');
const bodyParser = require('body-parser');
const app = express();


//mongodb ka connection 
mongoose.connect("mongodb://127.0.0.1:27017/notesDB" , {
     useNewUrlParser:true,
     useUnifiedTopology:true
});

// middlewares 
app.use(bodyParser.urlencoded({extended:true}));
app.use(bodyParser.json());
app.use(express.static("public"));

// modals and routes 

const Note = require("./modals/Notes");

app.get('/api/notes',async(req,res)=>{
     const notes = await Note.find();
     res.json(notes);
})

app.post('/api/notes',async(req,res)=>{
     const {content } = req.body;
     const newNote = new Note({content});
     await newNote.save();
     res.json({message:'Note Saved'});
});

app.delete('/api/notes/:id',async(req,res)=>{
     await Note.findByIdAndDelete(req.params.id);
     res.json("Message Deleted");
});



// server ko start krna hai 
app.listen(5000,()=>{
     console.log("server started ");
})