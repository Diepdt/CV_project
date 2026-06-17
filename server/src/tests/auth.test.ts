import AuthService from '../modules/auth/auth.service';
import User from '../modules/users/user.model';
import bcrypt from 'bcryptjs';

jest.mock('../modules/users/user.model');
jest.mock('bcryptjs');

describe('AuthService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('login', () => {
    it('should throw error if user not found', async () => {
      (User.findOne as jest.Mock).mockReturnValue({
        select: jest.fn().mockResolvedValue(null)
      });
      await expect(AuthService.login('test@test.com', '123456')).rejects.toThrow('Email hoặc mật khẩu không chính xác');
    });

    it('should return user and tokens if valid', async () => {
      const mockUser = { _id: '123', email: 'test@test.com', password: 'hashed', role: 'candidate', isActive: true, comparePassword: jest.fn().mockResolvedValue(true), save: jest.fn().mockResolvedValue(true) };
      (User.findOne as jest.Mock).mockReturnValue({
        select: jest.fn().mockResolvedValue(mockUser)
      });
      (bcrypt.compare as jest.Mock).mockResolvedValue(true);

      const result = await AuthService.login('test@test.com', '123456');
      expect(result).toHaveProperty('accessToken');
      expect(result).toHaveProperty('refreshToken');
      expect(result.user.email).toBe('test@test.com');
    });
  });
});
