import {BadRequestException, Injectable, NotFoundException} from '@nestjs/common';
import {CreateLicenceDTO} from "./dto/create-licence.dto";
import {Licence} from "./entity/licence.entity";

import {Repository} from "typeorm";
import {InjectRepository} from "@nestjs/typeorm";

@Injectable()

export class LicensesService {
    constructor(
        @InjectRepository(Licence)
        private readonly licenceRepository: Repository<Licence>,
    ) {
    }
    async createLicence(createLicence: CreateLicenceDTO):Promise<Licence> {
        if (createLicence.days <= 0) {
            throw new BadRequestException({error:`INVALID_DAYS`});
        }


        const licence = new Licence()
        licence.patientId = createLicence.patientId
        licence.startDate = createLicence.startDate
        licence.doctorId = createLicence.doctorId
        licence.days = createLicence.days
        licence.diagnosis = createLicence.diagnosis
        return await this.licenceRepository.save(licence);
    }

    async getLicenceByFolio(id: string): Promise<Licence> {
        const license = await this.licenceRepository.findOneBy({
            folio: id
        })
        if (!license) {
            throw new NotFoundException(`NOT_FOUND`);
        }
        return license

    }

    getAllLicences(patientId: string) {
        return this.licenceRepository.findBy({patientId})
    }

    async verifyByFolio(folio: string) {
        const license = await this.licenceRepository.findOneBy({
            folio
        })
        if (!license) {
            throw new NotFoundException({valid:false});
        }
        if (license.status !== "issued"){
            return {valid: false, status: license.status};
        }
        return {valid: true};



        return Promise.resolve(undefined);
    }

    async setPactState(state: string) {
        if (state !== "minimum state") {
            throw new BadRequestException({error: "Unknown state: " + state});
        }
        /*
        "patient 11111111-1 has issued license folio L-1001" → inserta LME válida.
        "no licenses for patient 22222222-2" → garantiza lista vacía.
        "license L-404 does not exist" → borra si existe.
        "issued license days>0 is creatable" → precondiciones para crear.
         */
        await this.createLicenceWithFolio({
            days:8,
            diagnosis:"diagnosis",
            doctorId:"doctorId",
            patientId:"33333333-3",
            startDate: new Date()
        },"L-33")
        await this.createLicenceWithFolio({
            days:14,
            diagnosis:"diagnosis",
            doctorId:"doctorId",
            patientId:"11111111-1",
            startDate: new Date()
        }, "L-1001")

        await this.licenceRepository.delete({patientId:"22222222-2"})
        await this.licenceRepository.delete({
            folio:"L-404"
        })


    }
    async createLicenceWithFolio(createLicence: CreateLicenceDTO, folio: string):Promise<Licence> {
        if (createLicence.days <= 0) {
            throw new BadRequestException({error:`INVALID_DAYS`});
        }


        const licence = new Licence()
        licence.patientId = createLicence.patientId
        licence.startDate = createLicence.startDate
        licence.doctorId = createLicence.doctorId
        licence.days = createLicence.days
        licence.diagnosis = createLicence.diagnosis
        licence.folio = folio
        return await this.licenceRepository.save(licence);
    }
}
