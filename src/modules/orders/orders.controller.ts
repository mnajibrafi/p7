import { Controller, Get, Post, Body } from '@nestjs/common';
import { OrdersService } from './orders.service.js';
import type { Order } from './orders.service.js';

interface CreateOrderDto {
  userId: number;
  productId: number;
  quantity: number;
}

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) { }

  @Get()
  findAll(): Order[] {
    return this.ordersService.findAll();
  }

  @Post()
  create(@Body() createOrderDto: CreateOrderDto): Order {
    return this.ordersService.create(
      createOrderDto.userId,
      createOrderDto.productId,
      createOrderDto.quantity,
    );
  }
}