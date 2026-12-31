import express from 'express';
import 'dotenv/config.js';
import cors from 'cors';
import morgan from 'morgan';

//prisma
import prisma from './config/prisma.js';
//router
import router from './routes/route.js';

//clerk
import { clerkMiddleware } from '@clerk/express';
import helmet from 'helmet';

const app = express();
const PORT = process.env.PORT;

const startServer = async () => {
  try {
    await prisma.$connect();
    console.log('Postgresql successfully connected');

    app.listen(PORT, () => {
      console.log(`Server is running successfully on port ${PORT}`);
    });
  } catch (error) {
    console.error('Database connection failed :', error);
    process.exit(1);
  }
};

startServer();

app.use(clerkMiddleware());
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan(process.env.NODE_ENV === 'development' ? 'dev' : 'combined'));
app.use('/api', router);
