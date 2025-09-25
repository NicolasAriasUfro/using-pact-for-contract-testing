import { Verifier } from '@pact-foundation/pact';
import * as path from 'node:path';
import axios from 'axios';
describe('Pact Provider Verification', () => {
    //setup provider app here
    const providerHost = process.env.PROVIDER_HOST || "localhost";
    const providerPort = process.env.PROVIDER_PORT || "8080";
    const providerBaseUrl = `http://${providerHost}:${providerPort}`;

    beforeAll(async () => {
        console.log(`Setting up the provider state at ${providerBaseUrl}...`);
        await axios.post(`${providerBaseUrl}/licenses/_pactState`, {
            state: "minimum state"
        });
    });

    it('validates the expectations of Consumer', async () => {
        const opts = {
            providerBaseUrl: providerBaseUrl,
            pactUrls: [path.resolve(process.cwd(), '/pacts/MedicoApp-Licencias.json'),
                path.resolve(process.cwd(), '/pacts/PortalPaciente-Licencias.json'),
                path.resolve(process.cwd(), '/pacts/ValidadorAseguradora-Licencias.json')],
            publishVerificationResult: true,
            providerVersion: '1.0.0',
        };
        // @ts-ignore
        await new Verifier(opts).verifyProvider();
    });
});
