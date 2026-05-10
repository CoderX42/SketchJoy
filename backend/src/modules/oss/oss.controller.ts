import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { OssService } from './oss.service';
import { UploadDto } from './dto/upload.dto';

@ApiTags('文件上传')
@Controller('oss')
export class OssController {
  constructor(private readonly ossService: OssService) {}

  @Get('token')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '获取上传凭证' })
  async getUploadToken(@Body() dto: UploadDto) {
    return this.ossService.getUploadToken(dto.folder);
  }

  @Post('upload')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '上传文件到OSS' })
  async uploadFile(
    @Body() body: { file: string; folder?: string },
  ) {
    const { file, folder } = body;
    // file 是 base64 编码的文件内容
    const buffer = Buffer.from(file, 'base64');

    // 根据文件头判断扩展名
    const ext = this.getExtFromBase64(file);

    const key = this.ossService.generateFileName(ext, folder);
    const url = await this.ossService.uploadFile(key, buffer);

    return { url, key };
  }

  private getExtFromBase64(base64: string): string {
    const head = base64.substring(0, 10);
    let ext = 'jpg';

    if (head.includes('/9j/4')) {
      ext = 'jpg';
    } else if (head.includes('iVBOR')) {
      ext = 'png';
    } else if (head.includes('R0lGO')) {
      ext = 'gif';
    } else if (head.includes('UEsDB')) {
      ext = 'webp';
    }

    return ext;
  }
}