import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { TenantsService } from './tenants.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('tenants')
@UseGuards(JwtAuthGuard)
export class TenantsController {
  constructor(private readonly tenantsService: TenantsService) {}

  @Get()
  findAll() {
    return this.tenantsService.findAll();
  }

  @Get('stats')
  getStats() {
    return this.tenantsService.getStats();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.tenantsService.findOne(id);
  }

  @Post()
  create(@Body() tenantData: any) {
    return this.tenantsService.create(tenantData);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() tenantData: any) {
    return this.tenantsService.update(id, tenantData);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.tenantsService.delete(id);
  }
}