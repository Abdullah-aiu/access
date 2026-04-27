import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards, Request } from '@nestjs/common';
import { Request as ExpressRequest } from 'express';
import { RoomsService } from './rooms.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('rooms')
@UseGuards(JwtAuthGuard)
export class RoomsController {
  constructor(private readonly roomsService: RoomsService) {}

  @Get()
  findAll(@Request() req: ExpressRequest) {
    return this.roomsService.findAll(req.user.tenantId);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Request() req: ExpressRequest) {
    return this.roomsService.findOne(id, req.user.tenantId);
  }

  @Post()
  create(@Body() roomData: any, @Request() req: ExpressRequest) {
    return this.roomsService.create({ ...roomData, tenantId: req.user.tenantId });
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() roomData: any, @Request() req: ExpressRequest) {
    return this.roomsService.update(id, req.user.tenantId, roomData);
  }

  @Put(':id/status')
  updateStatus(@Param('id') id: string, @Body() body: { status: string }, @Request() req: ExpressRequest) {
    return this.roomsService.updateStatus(id, req.user.tenantId, body.status);
  }

  @Delete(':id')
  delete(@Param('id') id: string, @Request() req: ExpressRequest) {
    return this.roomsService.delete(id, req.user.tenantId);
  }
}