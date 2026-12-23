import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class TenantsService {
  constructor(private readonly prisma: PrismaService) {}

  create(name: string) {
    return this.prisma.tenant.create({ data: { name } });
  }

  findAll() {
    return this.prisma.tenant.findMany();
  }
}
