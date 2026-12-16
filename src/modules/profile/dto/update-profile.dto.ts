import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  MaxLength,
  ValidateIf,
} from 'class-validator';

const URL_OPTIONS = { protocols: ['http', 'https'], require_protocol: true };

export class UpdateProfileDto {
  @ValidateIf((o) => o.name !== undefined)
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name!: string;

  @ValidateIf((o) => o.title !== undefined)
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  title?: string;

  @ValidateIf((o) => o.bio !== undefined)
  @IsString()
  @IsNotEmpty()
  @MaxLength(2000)
  bio?: string;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  headline?: string | null;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  location?: string | null;

  @IsOptional()
  @IsEmail()
  email?: string | null;

  @IsOptional()
  @IsUrl(URL_OPTIONS)
  avatarUrl?: string | null;

  @IsOptional()
  @IsUrl(URL_OPTIONS)
  resumeUrl?: string | null;
}
