import express from 'express';
import auth from '../middlewares/auth.middleware.js';
import {
createPost,
getPosts,
getPost,
updatePost,
deletePost
} from '../controllers/post.controller.js';


const router = express.Router();


router.get('/', getPosts);
router.get('/:id', getPost);
router.post('/', auth, createPost);
router.put('/:id', auth, updatePost);
router.delete('/:id', auth, deletePost);


export default router;