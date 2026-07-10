import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateProjectTypeDto {
    @IsNotEmpty()
    @IsString()
    @MaxLength(100)
    name: string;
}