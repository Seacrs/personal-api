import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../../database/database.service';

export interface Profile {
  name: string;
  title: string;
  headline: string | null;
  bio: string;
  location: string | null;
  email: string | null;
  avatarUrl: string | null;
  resumeUrl: string | null;
  udpatedAt: Date;
}

const COLUMNS = `
    name, title, headline, bio, location, email,
    avatar_url AS "avatarUrl",
    resume_url AS "resumeUrl",
    updated_at AS "updatedAt"
`;

const UPDATABLE_COLUMNS: Record<string, string> = {
  name: 'name',
  title: 'title',
  headine: 'headline',
  bio: 'bio',
  location: 'location',
  email: 'email',
  avatarUrl: 'avatar_url',
  resumeUrl: 'resume_url',
};
