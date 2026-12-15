import { plainToInstance } from "class-transformer";
import { 
    IsEnum,
    IsInt,
    IsNotEmpty,
    IsOptional,
    IsString,
    Max,
    Min,
    MinLength,
    validateSync,
} from 'class-validator'

enum Environment {
    Development = 'development',
    Production = 'production',
    Test = 'test',
}

class EnvironmentVariables {
    @IsEnum(Environment)
    NODE_ENV: Environment = Environment.Development;

    @IsInt()
    @Min(1)
    @Max(65535)
    PORT!: number;

    @IsString()
    @IsNotEmpty()
    DATABASE_URL!: string;

    @IsOptional()
    @IsString()
    CORS_ORIGIN?: string;

    @IsString()
    @MinLength(32)
    API_KEY!: string
}

export function validate(config: Record<string, unknown>) {
    const validated = plainToInstance(EnvironmentVariables, config, {
        enableImplicitConversion: true,
    });

    const errors = validateSync(validated);

    if(errors.length > 0) {
        const messages = errors.flatMap((e) => Object.values(e.constraints ?? {}));
        throw new Error(`Invalid environment variables:\n- ${messages.join('\n- ')}`);
    }

    return validated;
}
