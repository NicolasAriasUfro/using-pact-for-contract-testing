import { registerAs } from '@nestjs/config';

export default registerAs('database', () => ({
  database_host: process.env.POSTGRES_HOST || 'localhost',
  database_port: parseInt(process.env.POSTGRES_PORT || '5438', 10),
  database_user: process.env.POSTGRES_USER || 'postgres',
  database_db: process.env.POSTGRES_DB || 'contract-with-pact-medical',
  database_pass: process.env.POSTGRES_PASSWORD || 'postgres',
}));
