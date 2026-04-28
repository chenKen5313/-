import { Router } from 'express';
import { createReport, getReports, getReportById, updateReport, deleteReport, getReportStats } from '../controllers/reportController';
import { authenticateToken, requireAdmin } from '../middleware/auth';

const router = Router();

router.post('/', authenticateToken, createReport);
router.get('/', authenticateToken, getReports);
router.get('/stats', authenticateToken, requireAdmin, getReportStats);
router.get('/:id', authenticateToken, getReportById);
router.put('/:id', authenticateToken, updateReport);
router.delete('/:id', authenticateToken, deleteReport);

export default router;
