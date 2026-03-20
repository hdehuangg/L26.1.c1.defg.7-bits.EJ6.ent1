import Cl_mTrabajador from "../models/Cl_mTrabajador.js";
import Cl_vTrabajador from "../views/Cl_vTrabajador.js";
export default class Cl_cTrabajador {
    vTrabajador;
    pcp;
    constructor(pcp) {
        this.pcp = pcp;
        this.vTrabajador = new Cl_vTrabajador();
        this.vTrabajador.controlador = this;
        this.vTrabajador.mostrar();
    }
    aceptar() {
        let mTrabajador = new Cl_mTrabajador(this.vTrabajador.nombre, this.vTrabajador.sueldo);
        this.vTrabajador.ocultar();
        this.pcp.procesarTrabajador(mTrabajador);
    }
    cancelar() {
        this.vTrabajador.ocultar();
        this.pcp.procesarTrabajador(null);
    }
}
