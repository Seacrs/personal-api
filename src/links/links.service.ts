import { Injectable, NotFoundException } from '@nestjs/common';
import { Link, LinksRepository } from './links.repository';
import { CreateLinkDto } from './dto/create-link.dto';
import { UpdateLinkDto } from './dto/update-link.dto';

@Injectable()
export class LinksService {
  constructor(private readonly repo: LinksRepository) {}

  findAll(): Promise<Link[]> {
    return this.repo.findAll();
  }

  async findOne(id: number): Promise<Link> {
    const link = await this.repo.findOne(id);
    if (!link) throw new NotFoundException(`Link ${id} not found`);
    return link;
  }

  create(dto: CreateLinkDto): Promise<Link> {
    return this.repo.create(dto);
  }

  async update(id: number, dto: UpdateLinkDto): Promise<Link> {
    const link = await this.repo.update(id, dto);
    if (!link) throw new NotFoundException(`Link ${id} not found`);
    return link;
  }

  async remove(id: number): Promise<void> {
    const deleted = await this.repo.remove(id);
    if (!deleted) throw new NotFoundException(`Link ${id} not found`);
  }
}
