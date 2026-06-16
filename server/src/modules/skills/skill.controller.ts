import { Request, Response } from 'express';
import Skill from './skill.model';
import { ApiResponse } from '../../common/utils/ApiResponse';
import catchAsync from '../../common/utils/catchAsync';

export class SkillController {
  public static create = catchAsync(async (req: Request, res: Response) => {
    const { name, category, description } = req.body;
    const skill = await Skill.create({ name, category, description });
    return ApiResponse.success(res, skill, 201, 'Tạo kỹ năng thành công');
  });

  public static list = catchAsync(async (req: Request, res: Response) => {
    const filter = req.query.category ? { category: req.query.category } : {};
    const skills = await Skill.find(filter).sort('name');
    return ApiResponse.success(res, skills, 200, 'Tải danh sách kỹ năng thành công');
  });
}

export default SkillController;
