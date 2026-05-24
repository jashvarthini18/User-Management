import express from 'express';
import { getRecords } from '../controllers/userController';

const router = express.Router();

router.get('/records', getRecords);

export default router;