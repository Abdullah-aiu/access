import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './auth/auth.module';
import { TenantsModule } from './tenants/tenants.module';
import { RoomsModule } from './rooms/rooms.module';
import { BookingsModule } from './bookings/bookings.module';
import { RedisModule } from './common/redis/redis.module';
import { CloudinaryModule } from './common/cloudinary/cloudinary.module';
import { UsersModule } from './users/users.module';
import { FilesModule } from './files/files.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRoot(process.env.MONGO_URI || 'mongodb://root:example@mongo:27017/access?authSource=admin'),
    AuthModule,
    TenantsModule,
    RoomsModule,
    BookingsModule,
    RedisModule,
    CloudinaryModule,
    UsersModule,
    FilesModule,
  ],
})
export class AppModule {}
