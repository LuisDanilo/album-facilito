import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsOptional, IsString, Min } from 'class-validator';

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
