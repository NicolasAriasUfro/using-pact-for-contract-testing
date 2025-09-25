import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { Licence } from '../src/licenses/entity/licence.entity';

const testConfig: TypeOrmModuleOptions = {
    type: 'sqlite',
    database: ':memory:',
    dropSchema: true,
    entities: [Licence],
    synchronize: true,
    logging: false,
};

export default testConfig;
