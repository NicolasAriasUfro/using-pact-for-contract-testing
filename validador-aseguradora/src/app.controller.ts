import {Controller, Get, Param} from '@nestjs/common';
import { AppService } from './app.service';

/*
GET /insurer/licenses/{folio}/verify
Llama a Licencias GET /licenses/{folio}/verify y propaga { valid: true|false, ... }
GET /insurer/patients/{patientId}/licenses
Llama a Licencias GET /licenses?patientId=... y propaga la lista.
 */
import axios from "axios";
import * as process from "node:process";
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {
  }

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
  @Get('insurer/licenses/:folio/verify')
  verifyLicense() {
      const base_url = `http://${process.env.PROVIDER_HOST || "localhost"}:${process.env.PROVIDER_PORT || "8080"}`;
      axios.get(`${base_url}/licenses/verify`).then(response => {
          if (response.status === 200) {
              return JSON.stringify({valid: true});
          }
      }).catch(error => {
          return JSON.stringify({ valid: false });
      });
  }
    @Get('insurer/patients/:patientId/licenses')
    getLicences(@Param("patientId")patientId:string): string {
        let licences = [];
        const base_url = `http://${process.env.PROVIDER_HOST || "localhost"}:${process.env.PROVIDER_PORT || "8080"}`;
        axios.get(`${base_url}/licenses`,{params:{patientId:patientId}}).then(response => {licences = response.data}).catch(error => {});
        return JSON.stringify(licences);
    }
}
