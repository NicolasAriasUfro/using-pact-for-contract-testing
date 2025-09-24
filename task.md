## Actividad: Pruebas de Contrato en Microservicios
Genera un sistema que permita emitir, consultar y verificar licencias médicas electrónicas usando pruebas de contrato (Consumer-Driven Contracts con Pact). La verificación se hace localmente, contenedorizada con Docker.

### Arquitectura mínima (3 servicios)

1. Licencias (proveedor de datos)
2. Portal Paciente (consumidor de Licencias)
3. Validador Aseguradora (consumidor de Licencias)
### Reglas mínimas

- Una licencia válida: status="issued" y días > 0.
- Si días <= 0, se rechaza la emisión (400).
### Endpoints requeridos


#### Licencias

- POST /licenses
Req: { patientId, doctorId, diagnosis, startDate, days }
201: { folio, patientId, doctorId, diagnosis, startDate, days, status:"issued" }
400: { error:"INVALID_DAYS" } si días<=0
- GET /licenses/{folio} → 200 (objeto) / 404 { error:"NOT_FOUND" }
- GET /licenses?patientId={id} → 200 [ ... ] (lista, quizá vacía)
- GET /licenses/{folio}/verify → 200 { valid:true } si existe y issued; 404 { valid:false }
#### Portal Paciente

- GET /patient/{patientId}/licenses
Llama a Licencias GET /licenses?patientId=... y propaga la lista.
#### Validador Aseguradora

- GET /insurer/licenses/{folio}/verify
Llama a Licencias GET /licenses/{folio}/verify y propaga { valid: true|false, ... }
- GET /insurer/patients/{patientId}/licenses
Llama a Licencias GET /licenses?patientId=... y propaga la lista.

Cada servicio debe almacenar datos necesarios en bases de datos locales (puede ser 1 gral o 1 por servicio)



### Contratos Pact a implementar (3 relaciones)

1. Médico App (consumidor) → Licencias (proveedor)
Positivo: POST /licenses con days=7 → 201 con folio.
Negativo: POST /licenses con days=0 → 400 { error:"INVALID_DAYS" }.
2. Portal Paciente (consumidor) → Licencias (proveedor)
Positivo: GET /licenses?patientId=11111111-1 → 200 con ≥1 licencia.
Borde: GET /licenses?patientId=22222222-2 → 200 [].
3. Validador Aseguradora (consumidor) → Licencias (proveedor)
Positivo: GET /licenses/{folio}/verify (folio existente issued) → 200 { valid:true }.
Negativo: GET /licenses/NOEXIST/verify → 404 { valid:false }.
Los *.pact deben generarse desde tests de consumidor (no a mano) y guardarse en ./pacts.

Provider States (obligatorio, preparando datos reales)

### En Licencias implementar:

- POST /_pactState con { "state": "<nombre>" } → 200
- Estados mínimos:
  - "patient 11111111-1 has issued license folio L-1001" → inserta LME válida.
  - "no licenses for patient 22222222-2" → garantiza lista vacía.
  - "license L-404 does not exist" → borra si existe.
  - "issued license days>0 is creatable" → precondiciones para crear.
### Ejecución (lo que deben demostrar)

1. Arrancar servicios: docker compose up -d licencias portal-paciente validador-aseguradora.
2. Generar contratos (consumer tests): docker compose run --rm consumer-tests <comando tests> → aparecen ./pacts/*.json.
3. Verificar proveedor (Licencias): docker compose run --rm verify-licencias → éxito.
### Entregable

- Repositorio Git con código de los 3 servicios, docker-compose.yml, consumer-tests/, pacts/, migraciones/seed y README con pasos exactos. En el readme detallar los desafíos que conllevó el desarrollo de la actividad. Se revisará el detalle de contribuciones en el repositorio en el caso de trabajar en grupos.
- Video (3–5 min): levantamiento, generación de *.pact, verificación del proveedor en verde.

