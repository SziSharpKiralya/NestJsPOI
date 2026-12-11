import { IsInt, IsNumber, IsPositive, IsString, Min, MinLength } from "class-validator";

export class CreateTownDto {
    @IsString()
    @MinLength(2, {message: 'Name must be at least 2 characters long'})
    name: string;
    
    @IsInt()
    @Min(0, {message: 'Population must be a non-negative integer'})
    population: number;

    @IsNumber()
    @IsPositive({message: 'Area must be a positive number'})
    area: number;
}