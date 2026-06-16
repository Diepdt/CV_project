import { Request, Response } from 'express';
import CompanyService from './company.service';
import { ApiResponse } from '../../common/utils/ApiResponse';
import catchAsync from '../../common/utils/catchAsync';

export class CompanyController {
  public static createCompany = catchAsync(async (req: Request, res: Response) => {
    const company = await CompanyService.createCompany(req.body);
    return ApiResponse.success(res, company, 201, 'Tạo công ty thành công');
  });

  public static getCompany = catchAsync(async (req: Request, res: Response) => {
    const company = await CompanyService.getCompanyById(req.params.id);
    return ApiResponse.success(res, company, 200, 'Tải thông tin công ty thành công');
  });

  public static listCompanies = catchAsync(async (req: Request, res: Response) => {
    const list = await CompanyService.getAllCompanies();
    return ApiResponse.success(res, list, 200, 'Tải danh sách công ty thành công');
  });
}

export default CompanyController;
