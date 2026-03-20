import Cl_mEmpresa from "../models/Cl_mEmpresa.js";
import Cl_vEmpresa from "../views/Cl_vEmpresaBootstrap.js";
import Cl_cTrabajador from "./Cl_cTrabajador.js";

export default class Cl_cEmpresa {
    private mEmpresa: Cl_mEmpresa;
    private vEmpresa: Cl_vEmpresa;

    constructor() {
        this.mEmpresa = new Cl_mEmpresa();
        this.vEmpresa = new Cl_vEmpresa();
        this.vEmpresa.controlador = this;
    }

    agregarTrabajador(): void {
        this.vEmpresa.ocultar();
        new Cl_cTrabajador(this);
    }

    procesarTrabajador(mTrabajador: any): void {
        if (mTrabajador) {
            this.mEmpresa.procesarTrabajador(mTrabajador);
            this.vEmpresa.reportar(
                this.mEmpresa.totalSueldos(),
                this.mEmpresa.totalTrabajadores(),
                mTrabajador.nombre
            );
        }
        this.vEmpresa.mostrar();
    }
}