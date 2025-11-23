import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Item } from './entities/item.entity';

interface CacheItem {
  data: Item[];
  timestamp: number;
}

@Injectable()
export class ItemsService {
  private cache = new Map<string, CacheItem>();
  private readonly CACHE_TTL = 60000; // 60 секунд

  constructor(
    @InjectRepository(Item)
    private itemsRepository: Repository<Item>,
  ) {}

  async findAll(limit: number = 10, offset: number = 0): Promise<Item[]> {
    const cacheKey = `items_${limit}_${offset}`;

    // Проверяем кэш
    const cached = this.cache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < this.CACHE_TTL) {
      return cached.data;
    }

    // Запрашиваем из БД
    const items = await this.itemsRepository.find({
      take: limit,
      skip: offset,
      order: { id: 'ASC' },
    });

    // Сохраняем в кэш
    this.cache.set(cacheKey, {
      data: items,
      timestamp: Date.now(),
    });

    return items;
  }

  // Очистка устаревшего кэша
  private cleanupCache(): void {
    const now = Date.now();
    for (const [key, value] of this.cache.entries()) {
      if (now - value.timestamp > this.CACHE_TTL) {
        this.cache.delete(key);
      }
    }
  }

  async count(): Promise<number> {
    return this.itemsRepository.count();
  }

  async seedData(): Promise<void> {
    const count = await this.count();
    console.log('seedData()');

    if (count === 0) {
      console.log('Seeding database with 50,000 items...');

      const batchSize = 1000;
      const totalItems = 50000;

      for (let i = 0; i < totalItems; i += batchSize) {
        const items: Partial<Item>[] = [];

        for (let j = i + 1; j <= i + batchSize && j <= totalItems; j++) {
          items.push({
            name: `Item ${j}`,
            created_at: new Date(Date.now() - Math.random() * 10000000000),
          });
        }
        await this.itemsRepository.save(items);
      }

      console.log('Database seeding completed!');
    }
  }
}
