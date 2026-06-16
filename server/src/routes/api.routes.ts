import { Router, Request, Response } from 'express';

const router = Router();

/**
 * @route   GET /api/status
 * @desc    Check API Health Status
 * @access  Public
 */
router.get('/status', (req: Request, res: Response) => {
  res.json({
    success: true,
    message: 'Backend API is running smoothly',
    timestamp: new Date(),
    env: process.env.NODE_ENV,
  });
});

/**
 * Placeholder CV Routes
 */
router.get('/cv', (req: Request, res: Response) => {
  res.json({
    success: true,
    message: 'GET /api/cv placeholder - Ready for CV list / search logic',
    data: []
  });
});

router.post('/cv/upload', (req: Request, res: Response) => {
  res.json({
    success: true,
    message: 'POST /api/cv/upload placeholder - Ready for CV upload & parsing'
  });
});

/**
 * Placeholder Jobs Routes
 */
router.get('/jobs', (req: Request, res: Response) => {
  res.json({
    success: true,
    message: 'GET /api/jobs placeholder - Ready for job vacancies data',
    data: []
  });
});

/**
 * Placeholder AI Matching Routes
 */
router.post('/matching/match', (req: Request, res: Response) => {
  res.json({
    success: true,
    message: 'POST /api/matching/match placeholder - Ready for AI matching logic',
    matchScore: 0.85,
    details: 'Example match score based on mock comparison'
  });
});

export default router;
