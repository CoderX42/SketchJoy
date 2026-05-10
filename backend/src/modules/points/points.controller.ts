import { Controller, Get, Post, Body, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser, CurrentUserPayload } from '../../common/decorators/current-user.decorator';
import { PointsService } from './points.service';
import { DeductPointsDto } from './dto/deduct-points.dto';
import { RechargePointsDto } from './dto/recharge-points.dto';
import { QueryDto } from './dto/query.dto';

@ApiTags('积分')
@Controller('points')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class PointsController {
  constructor(private readonly pointsService: PointsService) {}

  @Get('records')
  @ApiOperation({ summary: '获取积分记录' })
  async getRecords(
    @CurrentUser() user: CurrentUserPayload,
    @Query() query: QueryDto,
  ) {
    return this.pointsService.getRecords(user.userId, query.page, query.pageSize);
  }

  @Post('deduct')
  @ApiOperation({ summary: '扣减积分' })
  async deduct(
    @CurrentUser() user: CurrentUserPayload,
    @Body() dto: DeductPointsDto,
  ) {
    return this.pointsService.deduct(user.userId, dto);
  }

  @Post('recharge')
  @ApiOperation({ summary: '充值积分' })
  async recharge(
    @CurrentUser() user: CurrentUserPayload,
    @Body() dto: RechargePointsDto,
  ) {
    return this.pointsService.recharge(user.userId, dto);
  }
}