import {Controller, Get, Param} from '@nestjs/common';
import { AppService } from './app.service';
import axios from "axios";
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
  @Get('patient/:id/licences')
    getLicences(@Param("id") id:string): string {
      let licences = [];
      const url = `http://licencias:8080/patient/${id}/licences`;
      axios.get(url).then(response => {licences = response.data}).catch(error => {});
      return JSON.stringify(licences);
  }
}
