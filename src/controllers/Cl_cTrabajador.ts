import Cl_mTrabajador from "../models/Cl_mTrabajador.js";
import Cl_vTrabajador from "../views/Cl_vTrabajadorBootstrap.js";

export default class Cl_cTrabajador {
    private vTrabajador: Cl_vTrabajador;
    private pcp: any;

    constructor(pcp: any) {
        this.pcp = pcp;
        this.vTrabajador = new Cl_vTrabajador();
        this.vTrabajador.controlador = this;
        this.vTrabajador.mostrar();
    }

    aceptar(): void {
        let mTrabajador = new Cl_mTrabajador(this.vTrabajador.nombre, this.vTrabajador.sueldo);
        this.vTrabajador.ocultar();
        this.pcp.procesarTrabajador(mTrabajador);
    }

    cancelar(): void {
        this.vTrabajador.ocultar();
        this.pcp.procesarTrabajador(null);
    }
}