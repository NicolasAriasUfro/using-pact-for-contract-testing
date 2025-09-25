import { Module } from '@nestjs/common';
import { LicensesModule } from '../../src/licenses/licenses.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Licence } from '../../src/licenses/entity/licence.entity';

@Module({
    imports: [
        LicensesModule,
        TypeOrmModule.forRoot({
            type: 'sqlite',
            database: ':memory:',
            entities: [Licence],
            synchronize: true,
            dropSchema: true,
        }),
    ],
})
export class TestAppModule {}
