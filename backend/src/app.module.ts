import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ItemsModule } from './items/items.module';
import { Item } from './items/entities/item.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432'),
      username: process.env.DB_USERNAME || 'postgres',
      password: process.env.DB_PASSWORD || 'postgres',
      database: process.env.DB_NAME || 'loadtest',
      entities: [Item],
      synchronize: true,
      retryDelay: 3000,
      retryAttempts: 5,
      extra: {
        max: 20,
        connectionTimeoutMillis: 5000,
      },
    }),
    ItemsModule,
  ],
})
export class AppModule {}
