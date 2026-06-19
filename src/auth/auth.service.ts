import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  validateUser(email: string, password: string) {
    if (
      email === 'user@aemenersol.com' &&
      password === 'Test@123'
    ) {
      return {
        id: 1,
        email,
        role: 'user',
      };
    }

    return null;
  }

  login(email: string, password: string) {
    const user = this.validateUser(email, password);

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    return {
      token: this.jwtService.sign(payload), // <-- Angular expects "token"
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
      },
    };
  }
}