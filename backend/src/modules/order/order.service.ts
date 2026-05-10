import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order, OrderStatus, OrderType } from '../../entities/order.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { QueryOrdersDto } from './dto/query-orders.dto';

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(Order)
    private orderRepository: Repository<Order>,
  ) {}

  async create(userId: string, dto: CreateOrderDto) {
    const order = this.orderRepository.create({
      userId,
      type: dto.type,
      packageId: dto.packageId,
      amount: dto.amount,
      status: OrderStatus.PENDING,
    });

    return this.orderRepository.save(order);
  }

  async getOrders(userId: string, query: QueryOrdersDto) {
    const { page = 1, pageSize = 20, status } = query;

    const where: any = { userId };
    if (status) {
      where.status = status;
    }

    const [list, total] = await this.orderRepository.findAndCount({
      where,
      order: { createdAt: 'DESC' },
      skip: (page - 1) * pageSize,
      take: pageSize,
    });

    return {
      list,
      pagination: { page, pageSize, total },
    };
  }

  async getOrderById(id: string, userId: string) {
    const order = await this.orderRepository.findOne({
      where: { id, userId },
    });

    if (!order) {
      throw new NotFoundException('订单不存在');
    }

    return order;
  }

  async handlePaymentCallback(orderId: string, transactionId: string) {
    const order = await this.orderRepository.findOne({ where: { id: orderId } });

    if (!order) {
      throw new NotFoundException('订单不存在');
    }

    if (order.status !== OrderStatus.PENDING) {
      return { message: '订单已处理' };
    }

    order.status = OrderStatus.PAID;
    order.paidAt = new Date();
    order.transactionId = transactionId;

    await this.orderRepository.save(order);

    return { success: true, orderId, transactionId };
  }

  async cancel(orderId: string, userId: string) {
    const order = await this.orderRepository.findOne({
      where: { id: orderId, userId },
    });

    if (!order) {
      throw new NotFoundException('订单不存在');
    }

    if (order.status !== OrderStatus.PENDING) {
      throw new NotFoundException('订单状态不允许取消');
    }

    order.status = OrderStatus.CANCELLED;
    await this.orderRepository.save(order);

    return { success: true };
  }
}