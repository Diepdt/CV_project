import { Request, Response } from 'express';
import CompanyService from './company.service';
import { ApiResponse } from '../../common/utils/ApiResponse';
import catchAsync from '../../common/utils/catchAsync';
import { BadRequestError } from '../../common/errors/AppError';
import RecruiterService from '../recruiters/recruiter.service';
import Recruiter from '../recruiters/recruiter.model';

export class CompanyController {
  public static createCompany = catchAsync(async (req: Request, res: Response) => {
    const company = await CompanyService.createCompany(req.body);
    
    if (req.user?.role === 'recruiter') {
      await RecruiterService.updateProfile(req.user.id, { companyId: company.id as any });
    }

    return ApiResponse.success(res, company, 201, 'Tạo công ty thành công');
  });

  public static updateMyCompany = catchAsync(async (req: Request, res: Response) => {
    const recruiter = await Recruiter.findOne({ userId: req.user!.id });
    if (!recruiter || !recruiter.companyId) {
      throw new BadRequestError('Bạn chưa tạo hoặc tham gia công ty nào');
    }
    
    const company = await CompanyService.updateCompany(recruiter.companyId.toString(), req.body);
    return ApiResponse.success(res, company, 200, 'Cập nhật công ty thành công');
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
