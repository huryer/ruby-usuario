import { Tema } from '../tema/tema';

export class Model {
    constructor(objeto?) {
      Object.assign(this, objeto);
    }
}

export class Usuario extends Model{
    id: number;
    nome: string;
    email: string;
    senha: string;
    dataNasc: string;
    sexo: string;
    temas?: Array<Tema>;
}
