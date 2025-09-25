/*
    Médico App (consumidor) → Licencias (proveedor)
    - Positivo: POST /licenses con days=7 → 201 con folio.
    - Negativo: POST /licenses con days=0 → 400 { error:"INVALID_DAYS" }.
*/

import {Matchers, MatchersV3, PactV4, SpecificationVersion} from "@pact-foundation/pact";
import * as path from "node:path";
import uploadLicense from "./clientMedicoApp";

const { like } = Matchers;

const pact = new PactV4({
    consumer: "MedicoApp",
    provider: "Licencias",
    dir: path.resolve(process.cwd(), "/pacts"),
    spec: SpecificationVersion.SPECIFICATION_VERSION_V4,
    logLevel: "info",
});

describe("Médico App (consumidor) → Licencias (proveedor)", () => {

    // ✅ Caso positivo
    it("crea licencia válida", async () => {
        const bodyPostLicense = {
            doctorId: "123",
            patientId: "456",
            diagnosis: "Flu",
            days: 7,
            startDate: "2025-09-10",
        };
        await pact.addInteraction()
            .uponReceiving("una solicitud POST a /licenses con days=7")
            .withRequest("POST", "/licenses", (builder) => {
                builder.headers({ "Content-Type": "application/json" })
                    .jsonBody(MatchersV3.like(bodyPostLicense))
            })
            .willRespondWith(201, (builder) => {
                builder.headers({ "Content-Type": "application/json" })
                    .jsonBody({
                        folio: like("L-1"),
                    })
            })
            .executeTest(async (mockService) => {
                const uploadedLicense = await uploadLicense(mockService.url, bodyPostLicense);
                expect(uploadedLicense.status).toBe(201);
                expect(uploadedLicense.data).toEqual({ folio: "L-1" });
        })
    });
    it("caso negativo: rechaza licencia inválida con days=0", async () => {
        const bodyPostLicenseInvalidDaysEqualZero = {
            doctorId: "123",
            patientId: "456",
            diagnosis: "Flu",
            days: 0,
            startDate: "2025-09-10",
        }
        await pact.addInteraction()
            .uponReceiving("una solicitud POST a /licenses con days=0")
            .withRequest("POST", "/licenses", (builder) => {
                builder.headers({"Content-Type": "application/json"})
                    .jsonBody(MatchersV3.like(bodyPostLicenseInvalidDaysEqualZero))
            })
            .willRespondWith(400, (builder) => {
                builder.headers({"Content-Type": "application/json"})
                    .jsonBody({
                        error: like("INVALID_DAYS"),
                    })})
            .executeTest(async (mockService) => {
                await uploadLicense(mockService.url, bodyPostLicenseInvalidDaysEqualZero).catch(e => {
                    expect(e.response.status).toBe(400);
                    expect(e.response.data).toEqual({error: "INVALID_DAYS"});
                })
            })


    })
});
