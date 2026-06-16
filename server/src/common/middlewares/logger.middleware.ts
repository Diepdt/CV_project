import { Request, Response, NextFunction } from 'express';

/**
 * Custom request logger middleware
 */
export const requestLogger = (req: Request, res: Response, next: NextFunction): void => {
  const start = Date.now();
  const { method, url, ip } = req;

  // Listen for the finish event to log once the response has been sent
  res.on('finish', () => {
    const duration = Date.now() - start;
    const statusCode = res.statusCode;
    
    // Choose status log color/format indicator
    let statusText = `${statusCode}`;
    if (statusCode >= 500) {
      statusText = `🔴 ${statusCode}`;
    } else if (statusCode >= 400) {
      statusText = `🟡 ${statusCode}`;
    } else if (statusCode >= 300) {
      statusText = `🔵 ${statusCode}`;
    } else {
      statusText = `🟢 ${statusCode}`;
    }

    console.log(
      `[HTTP] ${new Date().toISOString()} - ${method} ${url} - Status: ${statusText} - Duration: ${duration}ms - IP: ${ip}`
    );
  });

  next();
};

export default requestLogger;
