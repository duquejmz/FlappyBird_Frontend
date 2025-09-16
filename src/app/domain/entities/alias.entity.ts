export class Alias {
  public id?: number;
  public name: string;

  private constructor(name: string) {
    this.name = name;
  }

  public static create(name: string): Alias {
    if (!name) {
      throw new Error('Name is required');
    }
    return new Alias(name);
  }

  public static fromJSON(json: any): Alias {
    const alias = new Alias(json.name);
    alias.id = json.id;
    return alias;
  }

  public toJSON(): any {
    return {
      id: this.id,
      name: this.name
    };
  }
}
