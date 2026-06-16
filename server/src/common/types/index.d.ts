export {};

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        role: 'candidate' | 'recruiter' | 'admin';
        email: string;
      };
    }
  }
}
