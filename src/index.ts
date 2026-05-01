import express, { Request, Response } from 'express';
import { IResponse } from './types';

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req: Request, res: Response) => {
    const createresponse: IResponse<{nome:string}> = {
        data:{
                nome: 'Guilherme de Castro Krepke'
        },
        erro: false
    }
        res.json({ createresponse })
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})
