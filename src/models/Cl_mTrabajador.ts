export default class Cl_mTrabajador {
    private _nombre: string;
    private _sueldo: number;

    constructor(nombre: string, sueldo: number) {
        this._nombre = nombre;
        this._sueldo = sueldo;
    }

    set nombre(n: string) { this._nombre = n; }
    get nombre(): string { return this._nombre; }

    set sueldo(s: number) { this._sueldo = s; }
    get sueldo(): number { return this._sueldo; }
}