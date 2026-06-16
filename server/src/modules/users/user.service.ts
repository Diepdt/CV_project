import User, { IUser } from './user.model';
import { NotFoundError } from '../../common/errors/AppError';

export class UserService {
  /**
   * Get user by ID
   */
  public static async getUserById(id: string): Promise<IUser> {
    const user = await User.findById(id);
    if (!user) {
      throw new NotFoundError('Không tìm thấy người dùng này');
    }
    return user;
  }

  /**
   * Update user details
   */
  public static async updateUser(id: string, updateData: Partial<IUser>): Promise<IUser> {
    const user = await User.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });
    
    if (!user) {
      throw new NotFoundError('Không tìm thấy người dùng để cập nhật');
    }
    
    return user;
  }

  /**
   * Get all users (useful for admin, supporting queries)
   */
  public static async getAllUsers(filter: any = {}): Promise<IUser[]> {
    return User.find(filter);
  }
}

export default UserService;
