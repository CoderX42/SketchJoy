import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OSS from 'ali-oss';

@Injectable()
export class OssService {
  private client: OSS;

  constructor(private configService: ConfigService) {
    const accessKeyId = this.configService.get<string>('oss.accessKeyId');
    const accessKeySecret = this.configService.get<string>('oss.accessKeySecret');
    const region = this.configService.get<string>('oss.region');
    const bucket = this.configService.get<string>('oss.bucket');

    if (accessKeyId && accessKeySecret) {
      this.client = new OSS({
        region,
        accessKeyId,
        accessKeySecret,
        bucket,
      });
    }
  }

  async upload(file: Buffer, filename: string): Promise<string> {
    if (!this.client) {
      return `https://mock.oss.example.com/${filename}`;
    }

    const result = await this.client.put(filename, file);
    return result.url;
  }
}