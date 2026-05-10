import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as OSS from 'ali-oss';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class OssService {
  private client: OSS;
  private bucket: string;
  private cdnHost: string;

  constructor(private configService: ConfigService) {
    this.client = new OSS({
      region: this.configService.get<string>('oss.region'),
      accessKeyId: this.configService.get<string>('oss.accessKeyId'),
      accessKeySecret: this.configService.get<string>('oss.accessKeySecret'),
      bucket: this.configService.get<string>('oss.bucket'),
    });

    this.bucket = this.configService.get<string>('oss.bucket');
    this.cdnHost = this.configService.get<string>('oss.cdnHost');
  }

  async getUploadToken(folder?: string): Promise<{
    token: string;
    accessKeyId: string;
    accessKeySecret: string;
    bucket: string;
    cdnHost: string;
    expireAt: number;
  }> {
    const expireAt = Math.floor(Date.now() / 1000) + 3600);

    const policy = {
      expiration: new Date(expireAt * 1000).toISOString(),
      conditions: [
        ['content-length-range', 0, 104857600], // 100MB
        { bucket: this.bucket },
      ],
    };

    const policyString = Buffer.from(JSON.stringify(policy)).toString('base64');

    return {
      token: policyString,
      accessKeyId: this.configService.get<string>('oss.accessKeyId'),
      accessKeySecret: this.configService.get<string>('oss.accessKeySecret'),
      bucket: this.bucket,
      cdnHost: this.cdnHost,
      expireAt,
    };
  }

  generateFileName(ext: string, folder?: string): string {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const timestamp = Date.now();
    const uuid = uuidv4().split('-')[0];

    const path = folder
      ? `${folder}/${year}/${month}/${day}/${timestamp}-${uuid}.${ext}`
      : `${year}/${month}/${day}/${timestamp}-${uuid}.${ext}`;

    return path;
  }

  async uploadFile(key: string, file: Buffer): Promise<string> {
    try {
      await this.client.put(key, file);
      return `${this.cdnHost}/${key}`;
    } catch (error) {
      throw new Error(`上传文件失败: ${error.message}`);
    }
  }

  async deleteFile(key: string): Promise<void> {
    try {
      await this.client.delete(key);
    } catch (error) {
      throw new Error(`删除文件失败: ${error.message}`);
    }
  }

  getCdnUrl(key: string): string {
    return `${this.cdnHost}/${key}`;
  }
}