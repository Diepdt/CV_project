import { Request, Response, NextFunction, RequestHandler } from 'express';

/**
 * Wraps async Express handlers and forwards errors to the next middleware
 * @param fn Async RequestHandler
 */
export const catchAsync = (fn: (req: Request, res: Response, next: NextFunction) => Promise<any>): RequestHandler => {
  return (req: Request, res: Response, next: NextFunction) => {
    fn(req, res, next).catch(next);
  };
};
export default catchAsync;
