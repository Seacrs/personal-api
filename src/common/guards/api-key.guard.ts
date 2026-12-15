import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { createHash, timingSafeEqual } from "node:crypto";

@Injectable()
export class ApiKeyGuard implements CanActivate {
    private readonly expected: Buffer;

    constructor(config: ConfigService) {
        this.expected = this.hash(config.getOrThrow<string>('API_KEY'));
    }

    canActivate(context: ExecutionContext): boolean {
        const request = context.switchToHttp().getRequest()
        const header = request.headers['x-api-key'];

        const provided = Array.isArray(header) ? header[0] : header;

        if(!provided) {
            throw new UnauthorizedException('Missing API key');
        }

        if(!timingSafeEqual(this.hash(provided), this.expected)) {
            throw new UnauthorizedException('Invalid API key');
        }

        return true;
    }

    private hash(value: string): Buffer {
        return createHash('sha256').update(value).digest();
    }
}
