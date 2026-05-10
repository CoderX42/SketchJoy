import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser, CurrentUserPayload } from '../../common/decorators/current-user.decorator';
import { VipService } from './vip.service';
import { BuyVipDto } from './dto/buy-vip.dto';

@ApiTags('VIP')
@Controller('vip')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class VipController {
  constructor(private readonly vipService: VipService) {}

  @Get('packages')
  @ApiOperation({ summary: '获取VIP套餐列表' })
  async getVipPackages() {
    return this.vipService.getVipPackages();
  }

  @Get('status')
  @ApiOperation({ summary: '获取当前用户VIP状态' })
  async getVipStatus(@CurrentUser() user: CurrentUserPayload) {
    return this.vipService.getUserVipStatus(user.userId);
  }

  @Post('buy')
  @ApiOperation({ summary: '购买VIP套餐' })
  async buyVip(
    @CurrentUser() user: CurrentUserPayload,
    @Body() buyVipDto: BuyVipDto,
  ) {
    return this.vipService.buyVip(user.userId, buyVipDto);
  }
}