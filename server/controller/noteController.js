// include file
const commentModel = require('../model/commentModel');
const noteModel = require('../model/noteModel');
const userModel = require('../model/userModel');

const getAllNote = async (req, res) => {
  try {
    // const allNote = await noteModel.find();
    const allNote = await noteModel.find().populate({
        path: 'userId',              // field to populate (from noteModel)
        select: 'name email'    // fields from userModel you want to include
      });
    res.json(allNote);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

const getallUserNote = async(req, res) => {
    try {
        // console.log(req.body);
        const getUserNote = await noteModel.find({userId: req.userId})
        res.json(getUserNote)
    } catch (error) {
        res.status(500).send(error.message)
    }
}


const getNotesByUsername = async (req, res) => {
    try {
      const username = req.params.username;
  
      // Step 1: Find the user by name
      const user = await userModel.findOne({ name: username });
  
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
  
      // Step 2: Find all notes for this userId
      const usernotes = await noteModel.find({ userId: user._id });
  
      res.json(usernotes);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };

const newNote = async (req, res) =>  {
    try {

        // console.log(req.body);
        const { title, description } = req.body;
        
        const filePath = req.file ? req.file.filename : null;
        
        let newNote = new noteModel({
            title:title,
            description:description,
            image: filePath, // Save file path in DB if needed
            userId: req.userId,
        })
        saveUser = await newNote.save()
        res.json(saveUser);
    } catch (error) {
        res.status(500).send(error.message)
    }
}



const newComment = async (req, res) =>  {
    try {

        // console.log(req.body);
        const { comment, noteId } = req.body;
        // const userId = req.user.id;
        // const filePath = req.file ? req.file.filename : null;
        
        let newCommentText = new commentModel({
          comment:comment,
            noteId: noteId,
            userId: req.userId,
        })

        savecomment = await newCommentText.save()
        res.json(savecomment);
    } catch (error) {
        res.status(500).send(error.message)
    }
}

// Get comments for a specific note
const getCommet = async (req, res) => {
    try {
      const noteId = req.params.noteId;
      const comments = await commentModel.find({ noteId })
      .sort({ createdAt: -1 })
      .populate('userId', 'name');
      res.json(comments);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error fetching comments' });
    }
  };

const noteDetail = async(req, res) => {
    const id = req.params.id;
    console.log(id);
    try {
        const geNote = await noteModel.findById(id)
        res.json(geNote)
    } catch (error) {
        res.status(500).send(error.message)
    }
}
const updateNote = async(req, res) => {
    const id = req.params.id;
    const {title, description} = req.body;
    try {
        
        const updatenote = await noteModel.findByIdAndUpdate(id, { title, description }, {new: true})
        res.json(updatenote)
    } catch (error) {
        res.status(500).send(error.message)
    }
}
const delNote = async(req, res) => {
    try {
        const delNote = await noteModel.findByIdAndDelete(req.params.id)
        res.json(delNote)
    } catch (error) {
        res.status(500).send(error.message)
    }
}

module.exports = {
  getAllNote,
  getallUserNote,
  newNote,
  noteDetail,
  updateNote,
  delNote,
  newComment,
  getCommet,
  getNotesByUsername
};
