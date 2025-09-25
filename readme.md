Complicaciones en el desarrollo:
Al momento de crear el pact, fue difícil hacer la prueba del caso negativo, pues axios antepone el error que debería lanzar el backend... A posteriori se pudo ver que se solucionaron los problemas usando PactV4 en los tests.

Los microservicios fueron desarrollados usando Nest, por la familiaridad y robustez que brindan, ya que permiten crear servicios estructurados rápidamente.

A manera de anécdota, durante el desarrollo se cayó dockerhub, por ello se usaron imágenes que estaban en local para el desarrollo.

# Ejecución

el env va incluido en el repositorio

Primero levantamos los 3 microservicios.
```bash
docker compose up -d licencias database-contract-with-pact-medical portal-paciente validador-aseguradora 
```
Luego generamos los pact a partir de los test de los consumidores.
```bash
docker compose run --rm consumer-test
```
Ahora podemos ver los pact generados en la carpeta `pacts`, usaremos esos archivos para verificar el provider de licencias que ya está operativo.
```bash
docker compose run --rm verify-licencias
```
Finalmente, se pueden detener los servicios involucrados.
```bash
    docker compose down
```