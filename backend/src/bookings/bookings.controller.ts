import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards, Request } from '@nestjs/common';
import { Request as ExpressRequest } from 'express';
import { BookingsService } from './bookings.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('bookings')
@UseGuards(JwtAuthGuard)
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Get()
  findAll(@Request() req: ExpressRequest) {
    return this.bookingsService.findAll(req.user.tenantId);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Request() req: ExpressRequest) {
    return this.bookingsService.findOne(id, req.user.tenantId);
  }

  @Post()
  create(@Body() bookingData: any, @Request() req: ExpressRequest) {
    return this.bookingsService.create({ ...bookingData, tenantId: req.user.tenantId });
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() bookingData: any, @Request() req: ExpressRequest) {
    return this.bookingsService.update(id, req.user.tenantId, bookingData);
  }

  @Put(':id/checkin')
  checkIn(@Param('id') id: string, @Request() req: ExpressRequest) {
    return this.bookingsService.checkIn(id, req.user.tenantId);
  }

  @Put(':id/checkout')
  checkOut(@Param('id') id: string, @Request() req: ExpressRequest) {
    return this.bookingsService.checkOut(id, req.user.tenantId);
  }

  @Delete(':id')
  delete(@Param('id') id: string, @Request() req: ExpressRequest) {
    return this.bookingsService.delete(id, req.user.tenantId);
  }
}