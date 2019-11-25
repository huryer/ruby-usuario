export class Tag {
  id: number;
  tag: string;
  icon: string;
  color: string;
  constructor(values: Object = {}) {
    Object.assign(this, values);
  }
}
