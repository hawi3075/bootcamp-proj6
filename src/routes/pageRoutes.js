import express from 'express';
import * as pageController from '../controllers/pageController.js';

const router = express.Router();

router.get('/', pageController.getHome);
router.get('/about', pageController.getAbout);
router.get('/contact', pageController.getContact);
router.get('/status', pageController.getStatus);
router.post('/submit', pageController.postData);

export default router;