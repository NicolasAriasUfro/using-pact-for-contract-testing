import { MatchersV3, PactV4, SpecificationVersion } from "@pact-foundation/pact";
import * as path from "path";
import axios from "axios";

const { like } = MatchersV3;

const pact = new PactV4({
    consumer: "PortalPaciente",
    provider: "Licencias",
    dir: path.resolve(process.cwd(), "/pacts"),
    spec: SpecificationVersion.SPECIFICATION_VERSION_V4,
    logLevel: "info",
});

describe("Portal Paciente (consumidor) → Licencias (proveedor)", () => {

    // ✅ Caso positivo
    it("consulta licencia existente", () => {
        return pact
            .addInteraction()
            .given("patient 11111111-1 has issued license folio L-1001") // 👈 provider state
            .uponReceiving("una solicitud GET a /licenses/L-1001/verify")
            .withRequest("GET", "/licenses/L-1001/verify")
            .willRespondWith(200, (builder) => {
                builder.headers({ "Content-Type": "application/json; charset=utf-8" })
                    .jsonBody(like({ valid: true }));
            })
            .executeTest(async (mockServer) => {
                const response = await axios.get(`${mockServer.url}/licenses/L-1001/verify`);
                expect(response.status).toBe(200);
                expect(response.data).toEqual({ valid: true });
            });
    });

    // ❌ Caso negativo
    it("consulta licencia inexistente", () => {
        return pact
            .addInteraction()
            .given("license L-404 does not exist")
            .uponReceiving("una solicitud GET a /licenses/L-404/verify")
            .withRequest("GET", "/licenses/L-404/verify")
            .willRespondWith(404, (builder) => {
                builder.headers({ "Content-Type": "application/json; charset=utf-8" });
            })
            .executeTest(async (mockServer) => {
                const response = await axios
                    .get(`${mockServer.url}/licenses/L-404/verify`)
                    .catch((err) => err.response);
                expect(response.status).toBe(404);
            });
    });
});
