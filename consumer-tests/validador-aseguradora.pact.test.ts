/*
Validador Aseguradora (consumidor) → Licencias (proveedor)
Positivo: GET /licenses/{folio}/verify (folio existente issued) → 200 { valid:true }.
Negativo: GET /licenses/NOEXIST/verify → 404 { valid:false }.
 */
import { MatchersV3, PactV4, SpecificationVersion } from "@pact-foundation/pact";
import * as path from "path";
import axios from "axios";
const pact = new PactV4({
    consumer: "ValidadorAseguradora",
    provider: "Licencias",
    dir: path.resolve(process.cwd(), "/pacts"),
    spec: SpecificationVersion.SPECIFICATION_VERSION_V4,
    logLevel: "info",
})
describe('ValidadorAseguradora -> licencias', () => {

    it("consulta folio existente", () => {
        return pact
            .addInteraction()
            .given("license folio L-33 is issued")
            .uponReceiving("una solicitud GET a /licenses/L-33/verify")
            .withRequest("GET", "/licenses/L-33/verify")
            .willRespondWith(200, (builder) => {
                builder
                    .jsonBody({
                    valid: true
                })
            })
            .executeTest(mockServer => {
                return axios.get(`${mockServer.url}/licenses/L-33/verify`).then(response => {
                    expect(response.status).toBe(200)
                    expect(response.data).toEqual({ valid: true })
                })
            })
    })
    it("consulta folio inexistente", () => {
        return pact
            .addInteraction()
            .given("license folio L-404 does not exist")
            .uponReceiving("una solicitud GET a /licenses/NOEXIST/verify")
            .withRequest("GET", "/licenses/L-404/verify")
            .willRespondWith(404, (builder) => {
                builder
                    .jsonBody({
                    valid: false
                })
            })
            .executeTest(mockServer => {
                return axios.get(`${mockServer.url}/licenses/L-404/verify`).catch(err => {
                    expect(err.response.status).toBe(404)
                    expect(err.response.data).toEqual({ valid: false })
                })
            })
    })
})