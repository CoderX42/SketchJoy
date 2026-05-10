import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';

@Injectable()
export class WechatService {
  private readonly logger = new Logger(WechatService.name);
  private readonly appId: string;
  private readonly appSecret: string;
  private readonly authUrl = 'https://api.weixin.qq.com/sns/jscode2session';

  constructor(private configService: ConfigService) {
    this.appId = this.configService.get<string>('wechat.appId') || '';
    this.appSecret = this.configService.get<string>('wechat.appSecret') || '';
  }

  async getOpenid(code: string): Promise<string> {
    if (!this.appId || !this.appSecret) {
      this.logger.warn('微信配置未设置，使用模拟 openid');
      return `mock_openid_${code}`;
    }

    const url = `${this.authUrl}?appid=${this.appId}&secret=${this.appSecret}&js_code=${code}&grant_type=authorization_code`;

    try {
      const response = await axios.get(url);
      if (response.data.errcode) {
        throw new Error(`微信 API 错误: ${response.data.errmsg}`);
      }
      return response.data.openid;
    } catch (error) {
      this.logger.error(`获取 openid 失败: ${error}`);
      throw error;
    }
  }
}