import { I_vEmpresa } from "../interfaces/I_vEmpresa.js";

export default class Cl_vEmpresaBootstrap implements I_vEmpresa {
    private vista: HTMLElement | null;
    private btnAgregar: HTMLElement | null;
    private lblTotalSueldos: HTMLElement | null;
    private lblTotalTrabajadores: HTMLElement | null;
    private lblNombreUltimo: HTMLElement | null;

    constructor() {
        this.vista = document.getElementById("mainView");
        this.btnAgregar = document.getElementById("btnAgregar");
        this.lblTotalSueldos = document.getElementById("lblTotalSueldos");
        this.lblTotalTrabajadores = document.getElementById("lblTotalTrabajadores");
        this.lblNombreUltimo = document.getElementById("lblNombreUltimo");
    }

    mostrar(): void {
        if (this.vista) this.vista.style.display = "block";
    }

    ocultar(): void {
        if (this.vista) this.vista.style.display = "none";
    }

    reportar(totalSueldos: number, totalTrabajadores: number, nombre: string): void {
        if (this.lblTotalSueldos) this.lblTotalSueldos.innerHTML = totalSueldos.toFixed(2);
        if (this.lblTotalTrabajadores) this.lblTotalTrabajadores.innerHTML = totalTrabajadores.toString();
        if (this.lblNombreUltimo) this.lblNombreUltimo.innerHTML = nombre;
    }

    set controlador(c: any) {
        if (this.btnAgregar) this.btnAgregar.onclick = () => c.agregarTrabajador();
    }
}