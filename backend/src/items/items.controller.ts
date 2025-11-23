import { Controller, Get, Query, Post } from '@nestjs/common';
import { ItemsService } from './items.service';
import { Item } from './entities/item.entity';

@Controller('items')
export class ItemsController {
  constructor(private readonly itemsService: ItemsService) {}

  @Get()
  async findAll(
    @Query('limit') limit?: number,
    @Query('offset') offset?: number,
  ): Promise<Item[]> {
    return this.itemsService.findAll(limit, offset);
  }

  @Post('seed')
  async seedData(): Promise<{ message: string }> {
    await this.itemsService.seedData();
    return { message: 'Database seeded with 50,000 items' };
  }
}
