export class Model {
    constructor(objeto?) {
      Object.assign(this, objeto);
    }
}

export class Tema extends Model {
    id: number;
    desc: string;
    relacionados?: Array<Tema>;
}
