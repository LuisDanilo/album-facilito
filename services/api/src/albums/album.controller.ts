import { Controller, Get, Param, Post, Body, Delete, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { AlbumService } from './album.service';

@Controller('albums')
@ApiTags('albums')
export class AlbumController {
  constructor(private readonly albumService: AlbumService) {}

  @Get()
  @ApiOperation({ summary: 'List all albums' })
  @ApiResponse({
    status: 200,
    description: 'Return list of all albums',
  })
  findAll() {
    return this.albumService.getAllAlbums();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get album details with stickers' })
  @ApiParam({
    name: 'id',
    description: 'Album UUID',
    example: 'c1f2a3b4-5d6e-7f8a-9b0c-1d2e3f4a5b6c',
  })
  @ApiResponse({
    status: 200,
    description: 'Return album details with stickers',
  })
  @ApiResponse({ status: 404, description: 'Album not found' })
  findOne(@Param('id') id: string) {
    return this.albumService.getAlbumById(id);
  }

  @Get(':id/stickers')
  @ApiOperation({ summary: 'List stickers for an album' })
  @ApiParam({
    name: 'id',
    description: 'Album UUID',
    example: 'c1f2a3b4-5d6e-7f8a-9b0c-1d2e3f4a5b6c',
  })
  @ApiResponse({
    status: 200,
    description: 'Return list of stickers for the album',
  })
  @ApiResponse({ status: 404, description: 'Album not found' })
  findStickers(@Param('id') id: string) {
    return this.albumService.getStickersByAlbumId(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new album' })
  @ApiResponse({
    status: 201,
    description: 'Album successfully created',
  })
  create(
    @Body()
    createAlbumDto: {
      name: string;
      description?: string;
      totalStickers?: number;
      imageUrl?: string;
    }
  ) {
    return this.albumService.createAlbum(
      createAlbumDto.name,
      createAlbumDto.description,
      createAlbumDto.totalStickers,
      createAlbumDto.imageUrl
    );
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete an album' })
  @ApiParam({
    name: 'id',
    description: 'Album UUID',
    example: 'c1f2a3b4-5d6e-7f8a-9b0c-1d2e3f4a5b6c',
  })
  @ApiResponse({ status: 200, description: 'Album successfully deleted' })
  remove(@Param('id') id: string): void {
    this.albumService.deleteAlbum(id);
  }
}
