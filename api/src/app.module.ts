import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import {ConfigModule, ConfigService} from "@nestjs/config";
import {UsersModule} from "./models/users/users.module";
import {TypeOrmModule} from "@nestjs/typeorm";
import { GiftsModule } from './models/gifts/gifts.module';
import { CodesModule } from './models/codes/codes.module';
import { ClientsModule } from './models/clients/clients.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get('DB_USER'),
        password: configService.get('DB_PASSWORD'),
        database: configService.get('DB_NAME'),
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        synchronize: true,
      }),
      inject: [ConfigService],
    }),
    AuthModule,
    UsersModule,
    GiftsModule,
    CodesModule,
    ClientsModule
  ],

  controllers: [],
  providers: [],
})
export class AppModule {}
