const { Router } = require('express');
const router = Router(); 
// include file
const noteModel = require('../model/noteModel'); 
const upload = require('../middleware/upload');

const {getAllNote, getallUserNote, newNote, noteDetail, updateNote, delNote,newComment, getNotesByUsername, getCommet } = require('../controller/noteController')
const { signup, signin } = require('../controller/signinSignupController');
const auth = require('../middleware/auth'); 
const isAdmin = require('../middleware/auth');
const getAllUser = require('../controller/adminController'); 

// Sign Up New User
router.post('/signup', signup)

// Sign In User
router.post('/signin', signin)

// Get all webRoutes
router.get('/', getAllNote);

// Get all user noate
router.get('/userNote', auth, getallUserNote)

// Get all user
router.get('/alluser',isAdmin, auth, getAllUser)

router.post('/comment', auth, newComment)

router.get('/comments/:noteId', getCommet)

router.get('/allwriternotes/:username', getNotesByUsername);

// Create a new webRoute
router.post('/', auth, upload.single('file'), newNote)

// Get Single Note By ID
router.get('/:id', noteDetail)

// Update webRoute By ID
router.put('/:id', auth, updateNote)


// Delete webRoute By ID
router.delete('/:id', auth, delNote)

module.exports = router