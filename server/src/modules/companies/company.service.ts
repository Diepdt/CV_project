import Company, { ICompany } from './company.model';
import { NotFoundError, ConflictError } from '../../common/errors/AppError';

export class CompanyService {
  public static async createCompany(companyData: Partial<ICompany>): Promise<ICompany> {
    const existing = await Company.findOne({ name: companyData.name });
    if (existing) {
      throw new ConflictError('Tên công ty này đã tồn tại trên hệ thống');
    }
    return Company.create(companyData);
  }

  public static async getCompanyById(id: string): Promise<ICompany> {
    const company = await Company.findById(id);
    if (!company) {
      throw new NotFoundError('Không tìm thấy thông tin công ty');
    }
    return company;
  }

  public static async getAllCompanies(filter = {}): Promise<ICompany[]> {
    return Company.find(filter);
  }
}

export default CompanyService;
