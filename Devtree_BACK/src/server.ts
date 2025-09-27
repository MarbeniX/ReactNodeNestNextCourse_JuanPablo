import express from 'express'; //Importamos express
import 'dotenv/config'
import router from './router'; //Importamos el router
import { connectDB } from './config/db';

const app = express(); //Instancia del servidor

connectDB(); //Conectamos a la base de datos

app.use(express.json()); 

//Routes
app.use('/', router); 

export default app;