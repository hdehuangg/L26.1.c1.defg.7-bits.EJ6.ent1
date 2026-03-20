export default class Cl_mEmpresa {
    acumuladoSueldos;
    cantidadTrabajadores;
    constructor() {
        this.acumuladoSueldos = 0;
        this.cantidadTrabajadores = 0;
    }
    procesarTrabajador(t) {
        this.cantidadTrabajadores++;
        this.acumuladoSueldos += t.sueldo;
    }
    totalSueldos() {
        return this.acumuladoSueldos;
    }
    totalTrabajadores() {
        return this.cantidadTrabajadores;
    }
}
