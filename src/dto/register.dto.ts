import { IsEmail, IsNotEmpty, IsOptional, IsString, MinLength, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { RoleDto } from './role.dto';

export class RegisterDto {
    @IsString()
    @IsNotEmpty({ message: 'Full name is required' })
    name: string;

    @IsEmail({}, { message: 'Invalid email address' })
    email: string;

    @IsString()
    @IsNotEmpty({ message: 'City is required' })
    city: string;

    @IsString()
    @MinLength(6, { message: 'Password must be at least 6 characters' })
    password: string;

    @IsString()
    @MinLength(6)
    confirmPassword: string;

    @IsOptional()
    @ValidateNested()
    @Type(() => RoleDto)
    role: RoleDto;
}
