import { IsNotEmpty, IsString } from 'class-validator';

export class RoleDto {
    @IsString()
    @IsNotEmpty({ message: 'Role id is required' })
    id: string;

    @IsString()
    @IsNotEmpty({ message: 'Role name is required' })
    name: string;
}
