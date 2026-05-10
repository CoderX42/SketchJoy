import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class GetInviteLinkDto {
  @ApiPropertyOptional({ description: '邀请码（可选，不传则生成新邀请码）' })
  @IsString()
  @IsOptional()
  inviteCode?: string;
}