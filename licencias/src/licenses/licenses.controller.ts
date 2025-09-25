import {Body, Controller, Get, Header, Param, Post, Query} from '@nestjs/common';
import {LicensesService} from "./licenses.service";
import {CreateLicenceDTO} from "./dto/create-licence.dto";
import * as querystring from "node:querystring";
import {Licence} from "./entity/licence.entity";

@Controller('licenses')
export class LicensesController {
    constructor(private readonly licensesService: LicensesService) {}
    @Post()
    async createLicenses(@Body() createLicence: CreateLicenceDTO) {
        const licence =  this.licensesService.createLicence(createLicence);
        return licence;
    }
    @Get(":folio")
    async getByFolio(@Param('folio') id: string): Promise<Licence> {
        return this.licensesService.getLicenceByFolio(id);
    }
    @Get()
    async getAllLicences(@Query('patientId') patientId: string) {
        return this.licensesService.getAllLicences(patientId);
    }
    @Header("Content-Type", "application/json")
    @Get(":folio/verify")
    async verifyLicence(@Param('folio') folio: string) {
        return this.licensesService.verifyByFolio(folio);
    }
    @Post("_pactState")
    async setPactState(@Body() body:{state:string}) {
        await this.licensesService.setPactState(body.state);
    }
}
