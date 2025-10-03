import { plainToInstance } from 'class-transformer';
import {
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min,
  validateSync,
} from 'class-validator';

enum NodeEnvironment {
  Development = 'development',
  Production = 'production',
  Test = 'test',
}

export class EnvironmentVariables {
  @IsEnum(NodeEnvironment)
  public NODE_ENV!: NodeEnvironment;

  @IsString()
  public DATABASE_HOST!: string;

  @IsInt()
  @Min(1)
  @Max(65535)
  public DATABASE_PORT!: number;

  @IsString()
  public DATABASE_NAME!: string;

  @IsString()
  public DATABASE_USER!: string;

  @IsString()
  public DATABASE_PASSWORD!: string;

  @IsInt()
  @Min(1)
  @Max(65535)
  public PORT!: number;

  @IsOptional()
  @IsString()
  public PURCHASE_VERIFICATION_URL?: string;
}

export function validateEnvironment(
  configuration: Record<string, unknown>,
): EnvironmentVariables {
  const validatedConfiguration = plainToInstance(
    EnvironmentVariables,
    configuration,
    {
      enableImplicitConversion: true,
    },
  );
  const errors = validateSync(validatedConfiguration, {
    skipMissingProperties: false,
  });
  if (errors.length > 0) {
    throw new Error(errors.toString());
  }
  return validatedConfiguration;
}
