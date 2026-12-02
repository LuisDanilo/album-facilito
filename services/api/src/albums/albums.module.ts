import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { AlbumsController } from './albums.controller';
import { AlbumsService } from './albums.service';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [PassportModule.register({ defaultStrategy: 'jwt' }), AuthModule],
  providers: [AlbumsService],
  controllers: [AlbumsController],
  exports: [AlbumsService],
})
export class AlbumsModule {}
