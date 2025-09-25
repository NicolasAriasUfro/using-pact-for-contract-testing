import { Test, TestingModule } from '@nestjs/testing';
import { LicensesService } from './licenses.service';
import {TypeOrmModule} from "@nestjs/typeorm";
import {Licence} from "./entity/licence.entity";

describe('LicensesService', () => {
  let service: LicensesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
        imports:[TypeOrmModule.forRoot({
            type: 'sqlite',
            database: ':memory:',
            entities: [Licence],
            synchronize: true,
            dropSchema: true,
        }),
            TypeOrmModule.forFeature([Licence]),],
      providers: [LicensesService],
    }).compile();

    service = module.get<LicensesService>(LicensesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
