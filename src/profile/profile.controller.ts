import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('profile')
export class ProfileController {

  @UseGuards(JwtAuthGuard)
  @Get()
  getProfile(@Req() req: any) {
    return {
      message: 'Protected profile data',
      user: req.user,
    };
  }
}