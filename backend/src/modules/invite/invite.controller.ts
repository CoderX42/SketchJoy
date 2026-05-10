import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser, CurrentUserPayload } from '../../common/decorators/current-user.decorator';
import { InviteService } from './invite.service';
import { GetInviteLinkDto } from './dto/get-invite-link.dto';

@ApiTags('邀请')
@Controller('invite')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class InviteController {
  constructor(private readonly inviteService: InviteService) {}

  @Get('link')
  @ApiOperation({ summary: '获取邀请链接' })
  async getInviteLink(
    @CurrentUser() user: CurrentUserPayload,
    @Body() getInviteLinkDto: GetInviteLinkDto,
  ) {
    return this.inviteService.getInviteLink(user.userId, getInviteLinkDto.inviteCode);
  }

  @Get('records')
  @ApiOperation({ summary: '获取邀请记录' })
  async getInviteRecords(@CurrentUser() user: CurrentUserPayload) {
    return this.inviteService.getInviteRecords(user.userId);
  }

  @Post('claim/:recordId')
  @ApiOperation({ summary: '领取邀请奖励' })
  async claimReward(
    @CurrentUser() user: CurrentUserPayload,
    @Param('recordId') recordId: string,
  ) {
    return this.inviteService.claimInviteReward(user.userId, recordId);
  }
}