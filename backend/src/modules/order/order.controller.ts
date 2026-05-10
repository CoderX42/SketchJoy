import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser, CurrentUserPayload } from '../../common/decorators/current-user.decorator';
import { OrderService } from './order.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { QueryOrdersDto } from './dto/query-orders.dto';

@ApiTags('订单')
@Controller('orders')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Post()
  @ApiOperation({ summary: '创建订单' })
  async create(
    @CurrentUser() user: CurrentUserPayload,
    @Body() dto: CreateOrderDto,
  ) {
    return this.orderService.create(user.userId, dto);
  }

  @Get()
  @ApiOperation({ summary: '获取订单列表' })
  async getOrders(
    @CurrentUser() user: CurrentUserPayload,
    @Query() query: QueryOrdersDto,
  ) {
    return this.orderService.getOrders(user.userId, query);
  }

  @Get(':id')
  @ApiOperation({ summary: '获取订单详情' })
  async getOrderById(
    @CurrentUser() user: CurrentUserPayload,
    @Param('id') id: string,
  ) {
    return this.orderService.getOrderById(id, user.userId);
  }

  @Post(':id/cancel')
  @ApiOperation({ summary: '取消订单' })
  async cancel(
    @CurrentUser() user: CurrentUserPayload,
    @Param('id') id: string,
  ) {
    return this.orderService.cancel(id, user.userId);
  }

  @Post('callback')
  @ApiOperation({ summary: '支付回调' })
  async paymentCallback(
    @Body() body: { orderId: string; transactionId: string },
  ) {
    return this.orderService.handlePaymentCallback(body.orderId, body.transactionId);
  }
}