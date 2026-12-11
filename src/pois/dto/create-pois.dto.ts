import { IsInt, IsNumber, IsString, Max, Min, MinLength } from "class-validator";

export class CreatePoisDto {
    @IsString()
    @MinLength(3, {message: 'Name must be at least 3 characters long'})
    name: string;
    @IsInt()
    townId: number;
    @IsInt()
    poiTypeId: number;
    @IsNumber()
    @Min(-90, {message: 'Latitude must be greater than or equal to -90'})
    @Max(90, {message: 'Latitude must be less than or equal to 90'})
    latitude: number;
    @IsNumber()
    @Min(-180, {message: 'Longitude must be greater than or equal to -180'})
    @Max(180, {message: 'Longitude must be less than or equal to 180'})
    longitude: number;
}
