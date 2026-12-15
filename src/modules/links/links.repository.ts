import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../../database/database.service';
import { CreateLinkDto } from './dto/create-link.dto';
import { UpdateLinkDto } from './dto/update-link.dto';

export interface Link {
  id: number;
  label: string;
  url: string;
  icon: string | null;
  sortOrder: number;
  createdAt: Date;
}

const COLUMNS = `
    id, label, url, icon,
    sort_order AS "sortOrder",
    created_at AS "createdAt"
`;

const UPDATABLE_COLUMNS: Record<string, string> = {
  label: 'label',
  url: 'url',
  icon: 'icon',
  sortOrder: 'sort_order',
};

@Injectable()
export class LinksRepository {
  constructor(private readonly db: DatabaseService) {}

  findAll(): Promise<Link[]> {
    return this.db.query<Link>(
      `SELECT ${COLUMNS} FROM links ORDER BY sort_order, id`,
    );
  }

  async findOne(id: number): Promise<Link | null> {
    const rows = await this.db.query<Link>(
      `SELECT ${COLUMNS} FROM links WHERE id = $1`,
      [id],
    );
    return rows[0] ?? null;
  }

  async create(dto: CreateLinkDto): Promise<Link> {
    const rows = await this.db.query<Link>(
      `INSERT INTO links (label, url, icon, sort_order)
        VALUES ($1, $2, $3, $4)
        RETURNING ${COLUMNS}
        `,
      [dto.label, dto.url, dto.icon ?? null, dto.sortOrder ?? 0],
    );
    return rows[0];
  }

  async update(id: number, dto: UpdateLinkDto): Promise<Link | null> {
    const sets: string[] = [];
    const values: unknown[] = [];

    for (const [key, column] of Object.entries(UPDATABLE_COLUMNS)) {
      const value = dto[key as keyof UpdateLinkDto];
      if (value !== undefined) {
        values.push(value);
        sets.push(`${column} = $${values.length}`);
      }
    }

    if (sets.length === 0) return this.findOne(id);

    values.push(id);
    const rows = await this.db.query<Link>(
      `UPDATE links SET ${sets.join(', ')}
        WHERE id = $${values.length}
        RETURNING ${COLUMNS}`,
      values,
    );
    return rows[0] ?? null;
  }

  async remove(id: number): Promise<boolean> {
    const rows = await this.db.query(
      `DELETE FROM links WHERE id = $1 RETURNING id`,
      [id],
    );
    return rows.length > 0;
  }
}
