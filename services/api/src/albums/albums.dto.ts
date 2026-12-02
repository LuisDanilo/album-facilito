import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';

export class TopStickersQueryDto {
  @ApiPropertyOptional({ description: 'Maximum stickers to return', default: 10, minimum: 1, maximum: 50 })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(50)
  limit?: number;

  @ApiPropertyOptional({
    description: 'Popularity timeframe',
    enum: ['all_time', 'week', 'month'],
    default: 'all_time',
  })
  @IsOptional()
  @IsIn(['all_time', 'week', 'month'])
  timeframe?: 'all_time' | 'week' | 'month';

  @ApiPropertyOptional({ description: 'Filter stickers by album ID' })
  @IsOptional()
  @IsString()
  albumId?: string;
}

export class LikedAlbumsQueryDto {
  @ApiPropertyOptional({ description: 'Maximum albums to return', default: 5, minimum: 1, maximum: 50 })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(50)
  limit?: number;

  @ApiPropertyOptional({
    description: 'Popularity timeframe',
    enum: ['all_time', 'week', 'month'],
    default: 'month',
  })
  @IsOptional()
  @IsIn(['all_time', 'week', 'month'])
  timeframe?: 'all_time' | 'week' | 'month';
}

export class CreateAlbumDto {
  @ApiProperty({ description: 'Album name', example: "Cody's Sticker Album" })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiPropertyOptional({ description: 'Album description' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ description: 'Total number of stickers', example: 100, minimum: 1 })
  @IsInt()
  @Min(1)
  totalStickers!: number;

  @ApiPropertyOptional({ description: 'Album cover image URL' })
  @IsOptional()
  @IsString()
  imageUrl?: string;
}

export type StickerRarity = 'common' | 'rare' | 'legendary';

export class CreateStickerDto {
  @ApiProperty({ description: 'Album ID' })
  @IsString()
  @IsNotEmpty()
  albumId!: string;

  @ApiProperty({ description: 'Sticker number', example: 1, minimum: 1 })
  @IsInt()
  @Min(1)
  number!: number;

  @ApiProperty({ description: 'Sticker name', example: 'Sticker #1' })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiPropertyOptional({ description: 'Sticker image URL' })
  @IsOptional()
  @IsString()
  imageUrl?: string;

  @ApiPropertyOptional({
    description: 'Sticker rarity',
    enum: ['common', 'rare', 'legendary'],
    default: 'common',
  })
  @IsOptional()
  @IsString()
  rarity?: StickerRarity;
}
