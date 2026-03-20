import Cl_mTrabajador from "./Cl_mTrabajador.js";

export default class Cl_mEmpresa {
    private acumuladoSueldos: number;
    private cantidadTrabajadores: number;

    constructor() {
        this.acumuladoSueldos = 0;
        this.cantidadTrabajadores = 0;
    }

    procesarTrabajador(t: Cl_mTrabajador): void {
        this.cantidadTrabajadores++;
        this.acumuladoSueldos += t.sueldo;
    }

    totalSueldos(): number {
        return this.acumuladoSueldos;
    }

    totalTrabajadores(): number {
        return this.cantidadTrabajadores;
    }
}