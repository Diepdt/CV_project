import jwt from 'jsonwebtoken';
import User, { IUser } from '../users/user.model';
import { env } from '../../config/env';
import { BadRequestError, UnauthorizedError } from '../../common/errors/AppError';

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthResponse extends AuthTokens {
  user: {
    id: string;
    name: string;
    email: string;
    role: 'candidate' | 'recruiter' | 'admin';
  };
}

export class AuthService {
  /**
   * Register a new user account
   */
  public static async register(userData: Partial<IUser>): Promise<AuthResponse> {
    const { email } = userData;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new BadRequestError('Email này đã được sử dụng trên hệ thống');
    }

    // Create user (password is automatically hashed via pre-save hook)
    const user = await User.create(userData);
    
    // Generate both tokens
    const tokens = await this.generateAndStoreTokens(user);

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      ...tokens,
    };
  }

  /**
   * Authenticate email/password credentials
   */
  public static async login(email: string, password: string): Promise<AuthResponse> {
    // Select password explicitly since schema default is select: false
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      throw new UnauthorizedError('Email hoặc mật khẩu không chính xác');
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      throw new UnauthorizedError('Email hoặc mật khẩu không chính xác');
    }

    if (!user.isActive) {
      throw new BadRequestError('Tài khoản này đã bị khóa. Vui lòng liên hệ Admin.');
    }

    // Generate both tokens
    const tokens = await this.generateAndStoreTokens(user);

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      ...tokens,
    };
  }

  /**
   * Log out and revoke the active refresh token
   */
  public static async logout(userId: string): Promise<void> {
    const user = await User.findById(userId);
    if (user) {
      user.refreshToken = undefined;
      // Use save() instead of update so validations run or mongoose keeps tracks
      await user.save({ validateBeforeSave: false });
    }
  }

  /**
   * Verify refresh token and issue a new access token + rolling refresh token
   */
  public static async refreshSession(token: string): Promise<AuthResponse> {
    try {
      // 1. Verify Refresh Token signature
      const decoded = jwt.verify(token, env.JWT_REFRESH_SECRET) as { id: string };
      
      // 2. Find user and fetch refreshToken field explicitly
      const user = await User.findById(decoded.id).select('+refreshToken');
      
      if (!user || !user.refreshToken || user.refreshToken !== token) {
        throw new UnauthorizedError('Phiên làm việc không hợp lệ hoặc đã hết hạn.');
      }

      if (!user.isActive) {
        throw new BadRequestError('Tài khoản của bạn đã bị khóa.');
      }

      // 3. Generate new tokens (Rolling Tokens pattern)
      const tokens = await this.generateAndStoreTokens(user);

      return {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
        ...tokens,
      };
    } catch (error) {
      throw new UnauthorizedError('Token refresh không hợp lệ hoặc đã hết hạn.');
    }
  }

  /**
   * Generate both access & refresh tokens, and store refresh token in Mongoose
   */
  private static async generateAndStoreTokens(user: IUser): Promise<AuthTokens> {
    const accessToken = jwt.sign(
      {
        id: user.id,
        role: user.role,
        email: user.email,
      },
      env.JWT_SECRET,
      {
        expiresIn: env.JWT_EXPIRES_IN as any,
      }
    );

    const refreshToken = jwt.sign(
      {
        id: user.id,
      },
      env.JWT_REFRESH_SECRET,
      {
        expiresIn: env.JWT_REFRESH_EXPIRES_IN as any,
      }
    );

    // Save refresh token to user
    user.refreshToken = refreshToken;
    await user.save({ validateBeforeSave: false });

    return {
      accessToken,
      refreshToken,
    };
  }
}

export default AuthService;
