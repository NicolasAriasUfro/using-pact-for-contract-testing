import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { LicensesModule } from './licenses/licenses.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import databaseConfig from './configs/database.config';
import {Licence} from "./licenses/entity/licence.entity";

@Module({
  imports: [LicensesModule, TypeOrmModule.forRoot({
      type: 'postgres',
      host: databaseConfig().database_host,
      port: databaseConfig().database_port,
      username: databaseConfig().database_user,
      password: databaseConfig().database_pass,
      database: databaseConfig().database_db,
      entities: [Licence],
      synchronize: true,
  }),],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {

}
