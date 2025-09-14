import  Express  from 'express';
import cors from 'cors';
///Crear app
const app = Express();
const PORT = 4000;
//Funciones
app.use(cors());
app.use(Express.json());
//Ruta GET inicial
app.get('/',(reg, res)=>{
    res.send('Backend Funcionando');
});

//Escuchar en el puerto
app.listen(PORT, ()=>{
    console.log('Servidor escuchado');
});