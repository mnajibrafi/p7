import { BadRequestException, NotFoundException } from '@nestjs/common';
import { ProductsService } from '../products/products.service.js';
import { UsersService } from '../users/users.service.js';
import { OrdersService } from './orders.service.js';

describe('OrdersService', () => {
  let ordersService: OrdersService;
  let productsService: ProductsService;

  beforeEach(() => {
    const usersService = new UsersService();
    productsService = new ProductsService();
    ordersService = new OrdersService(usersService, productsService);
  });

  it('creates an order with the module response shape and calculated total', () => {
    expect(ordersService.create(1, 1, 2)).toEqual({
      id: 1,
      userId: 1,
      productId: 1,
      quantity: 2,
      totalPrice: 30000000,
    });
  });

  it('returns 404 when the user does not exist', () => {
    expect(() => ordersService.create(99, 1, 1)).toThrow(NotFoundException);
  });

  it('returns 404 when the product does not exist', () => {
    expect(() => ordersService.create(1, 99, 1)).toThrow(NotFoundException);
  });

  it('returns the specified 400 message for invalid quantity', () => {
    expect(() => ordersService.create(1, 1, 0)).toThrow(
      new BadRequestException('Quantity harus bilangan bulat > 0'),
    );
  });

  it('returns the specified 400 message when stock is insufficient', () => {
    expect(() => ordersService.create(1, 2, 999)).toThrow(
      new BadRequestException(
        'Stok tidak cukup. Tersedia: 50, diminta: 999',
      ),
    );
  });
});
