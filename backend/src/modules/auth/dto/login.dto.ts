import { IsString, IsNotEmpty, MinLength } from 'class-validator';

const MIN_PASSWORD_LENGTH = 6;

export class LoginDto {
  @IsString()
  @IsNotEmpty()
  username: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(MIN_PASSWORD_LENGTH)
  password: string;
}


