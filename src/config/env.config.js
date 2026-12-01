import dotenv from 'dotenv';

dotenv.config()

const PORT = process.env.PORT;
const NODE_ENV = process.env.NODE_ENV;

if (!PORT){
    console.error('Falta la variable de entorno PORT. Revisá tu archivo .env');
    process.exit(1);
}

if(!NODE_ENV){
    console.error('Falta la variable de entorno NODE_ENV. Revisá tu archivo .env');
    process.exit(1);
}

const port = Number(PORT);
if (Number.isNaN(port)) {
  console.error('PORT debe ser un número válido');
  process.exit(1);
}

const config = {
  port,
  nodeEnv: NODE_ENV,
};

export default config

