import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CreateAlbumDto } from './albums.dto';
import { CreateStickerDto } from './albums.dto';
import { AlbumsService } from './albums.service';

@Controller('albums')
@ApiTags('albums')
export class AlbumsController {
  constructor(private readonly albumsService: AlbumsService) {}

  @Get()
  @ApiOperation({ summary: 'List all albums' })
  @ApiResponse({ status: 200, description: 'Return list of albums' })
  getAlbums() {
    return this.albumsService.getAlbums();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get album by ID' })
  @ApiParam({ name: 'id', description: 'Album ID' })
  @ApiResponse({ status: 200, description: 'Return album details' })
  @ApiResponse({ status: 404, description: 'Album not found' })
  getAlbum(@Param('id') id: string) {
    return this.albumsService.getAlbum(id);
  }

  @Get(':id/stickers')
  @ApiOperation({ summary: 'Get stickers for an album' })
  @ApiParam({ name: 'id', description: 'Album ID' })
  @ApiResponse({ status: 200, description: 'Return list of stickers' })
  getStickers(@Param('id') id: string) {
    return this.albumsService.getStickers(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create album' })
  @ApiResponse({ status: 201, description: 'Album created' })
  create(@Body() createAlbumDto: CreateAlbumDto) {
    return this.albumsService.create(createAlbumDto);
  }

  @Post('/:id/stickers')
  @ApiOperation({ summary: 'Add sticker to album' })
  @ApiParam({ name: 'id', description: 'Album ID' })
  @ApiResponse({ status: 201, description: 'Sticker added to album' })
  @ApiResponse({ status: 400, description: 'Invalid sticker data' })
  addStickerToAlbum(@Param('id') id: string, @Body() createStickerDto: CreateStickerDto) {
    return this.albumsService.addStickerToAlbum(id, createStickerDto);
  }

  @Post('/onboarding/add-sticker')
  @ApiOperation({ summary: 'Add sticker to user collection during onboarding' })
  @ApiResponse({ status: 200, description: 'Sticker added to user collection' })
  @ApiResponse({ status: 400, description: 'Invalid sticker data' })
  async addStickerToUserCollection(
    @Body()
    body: {
      userId: string;
      stickerNumber: number;
      stickerName: string;
      rarity: 'common' | 'rare' | 'legendary';
    }
  ) {
    return this.albumsService.addStickerToUserCollection(
      body.userId,
      body.stickerNumber,
      body.stickerName,
      body.rarity
    );
  }
}
