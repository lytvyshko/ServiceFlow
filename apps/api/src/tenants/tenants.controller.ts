import { Body, Controller, Get, Post } from '@nestjs/common';
import { TenantsService } from './tenants.service.js';

@Controller('tenants')
export class TenantsController {
  constructor(private readonly tenantsService: TenantsService) {}

  @Post()
  create(@Body() body: { name: string }) {
    return this.tenantsService.create(body.name);
  }

  @Get()
  findAll() {
    return this.tenantsService.findAll();
  }
}
