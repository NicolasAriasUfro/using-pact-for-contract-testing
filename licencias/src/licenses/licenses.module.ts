import { Module } from '@nestjs/common';
import { LicensesController } from './licenses.controller';
import { LicensesService } from './licenses.service';
import {TypeOrmModule} from "@nestjs/typeorm";
import {Licence} from "./entity/licence.entity";

@Module({
    imports: [TypeOrmModule.forFeature([Licence])],
  controllers: [LicensesController],
  providers: [LicensesService]
})
export class LicensesModule {}
