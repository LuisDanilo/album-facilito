import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { compare, hash } from 'bcrypt';

@Injectable()
export class BcryptService {
  private readonly saltRounds: number;

  constructor(configService: ConfigService) {
    const configuredRounds = Number(configService.get<string>('BCRYPT_SALT_ROUNDS', '10'));

    this.saltRounds =
      Number.isFinite(configuredRounds) && configuredRounds > 0 ? configuredRounds : 10;
  }

  async hash(password: string): Promise<string> {
    return hash(password, this.saltRounds);
  }

  async compare(password: string, hashedPassword: string): Promise<boolean> {
    return compare(password, hashedPassword);
  }
}
