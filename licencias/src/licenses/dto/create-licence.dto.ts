import {IsInt, IsNumber, IsString, Min} from "class-validator";

export class CreateLicenceDTO {

    @IsString()
    patientId: string
    @IsString()
    doctorId: string
    @IsString()
    diagnosis: string
    @IsString()
    startDate: Date
    @IsInt()
    @Min(0)
    days:number
}