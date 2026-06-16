import { Response } from 'express';

export interface IPaginationMeta {
  page: number;
  limit: number;
  totalResults: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export class ApiResponse {
  /**
   * Send a success response
   */
  public static success<T>(
    res: Response, 
    data: T, 
    statusCode = 200, 
    message = 'Thao tác thành công',
    pagination?: IPaginationMeta
  ): Response {
    return res.status(statusCode).json({
      success: true,
      message,
      data,
      ...(pagination && { pagination })
    });
  }

  /**
   * Send an error response
   */
  public static error(
    res: Response,
    message = 'Đã xảy ra lỗi',
    statusCode = 500,
    errors: any = null,
    stack: string | undefined = undefined
  ): Response {
    return res.status(statusCode).json({
      success: false,
      message,
      errors,
      ...(process.env.NODE_ENV !== 'production' && stack && { stack })
    });
  }
}
