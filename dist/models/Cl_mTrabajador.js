export default class Cl_mTrabajador {
    _nombre;
    _sueldo;
    constructor(nombre, sueldo) {
        this._nombre = nombre;
        this._sueldo = sueldo;
    }
    set nombre(n) { this._nombre = n; }
    get nombre() { return this._nombre; }
    set sueldo(s) { this._sueldo = s; }
    get sueldo() { return this._sueldo; }
}
