import { Body, Controller, Delete, Get, Param, Post, Query, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiBearerAuth, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CreateAlbumDto } from './albums.dto';
import { CreateStickerDto } from './albums.dto';
import { LikedAlbumsQueryDto, TopStickersQueryDto } from './albums.dto';
import { AlbumsService } from './albums.service';

interface AuthenticatedRequest {
  user: { id: string; email: string; name: string };
}

@Controller('albums')
@ApiTags('albums')
export class AlbumsController {
  constructor(private readonly albumsService: AlbumsService) {}

  @Get('top-stickers')
  @ApiOperation({ summary: 'List top stickers by collection count' })
  @ApiResponse({ status: 200, description: 'Return ranked top stickers' })
  @ApiResponse({ status: 400, description: 'Invalid query parameters' })
  getTopStickers(@Query() query: TopStickersQueryDto) {
    return {
      success: true,
      data: {
        stickers: this.albumsService.getTopStickers(
          query.limit ?? 10,
          query.timeframe ?? 'all_time',
          query.albumId
        ),
      },
    };
  }

  @Get('liked-albums')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({ summary: 'List albums ranked by likes' })
  @ApiResponse({ status: 200, description: 'Return ranked liked albums' })
  @ApiResponse({ status: 401, description: 'Missing or invalid auth token' })
  getLikedAlbums(@Query() query: LikedAlbumsQueryDto) {
    return {
      success: true,
      data: {
        albums: this.albumsService.getLikedAlbums(query.limit ?? 5, query.timeframe ?? 'month'),
      },
    };
  }

  @Post(':id/like')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Like an album' })
  @ApiParam({ name: 'id', description: 'Album ID' })
  @ApiResponse({ status: 201, description: 'Album liked (idempotent)' })
  @ApiResponse({ status: 401, description: 'Missing or invalid auth token' })
  @ApiResponse({ status: 404, description: 'Album not found' })
  likeAlbum(@Param('id') id: string, @Req() req: AuthenticatedRequest) {
    this.albumsService.likeAlbum(id, req.user.id);
    return { success: true };
  }

  @Delete(':id/like')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Remove a like from an album' })
  @ApiParam({ name: 'id', description: 'Album ID' })
  @ApiResponse({ status: 200, description: 'Like removed' })
  @ApiResponse({ status: 401, description: 'Missing or invalid auth token' })
  @ApiResponse({ status: 404, description: 'Album not found' })
  unlikeAlbum(@Param('id') id: string, @Req() req: AuthenticatedRequest) {
    this.albumsService.unlikeAlbum(id, req.user.id);
    return { success: true };
  }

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
