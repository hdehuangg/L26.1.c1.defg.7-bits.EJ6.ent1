import { I_vTrabajador } from "../interfaces/I_vTrabajador.js";
declare var bootstrap: any;

export default class Cl_vTrabajadorBootstrap implements I_vTrabajador {
    private vista: HTMLElement | null;
    private inNombre: HTMLInputElement | null;
    private inSueldo: HTMLInputElement | null;
    private btnAceptar: HTMLElement | null;
    private btnCancelar: HTMLElement | null;

    constructor() {
        this.vista = document.getElementById("secView");
        this.inNombre = document.getElementById("inNombre") as HTMLInputElement;
        this.inSueldo = document.getElementById("inSueldo") as HTMLInputElement;
        this.btnAceptar = document.getElementById("btnAceptar");
        this.btnCancelar = document.getElementById("btnCancelar");
    }

    get nombre(): string {
        return this.inNombre ? this.inNombre.value : "";
    }

    get sueldo(): number {
        return this.inSueldo ? Number(this.inSueldo.value) : 0;
    }

    mostrar(): void {
        if (this.vista) this.vista.style.display = "block";
    }

    ocultar(): void {
        if (this.vista) {
            this.vista.style.display = "none";
            if (this.inNombre) this.inNombre.value = "";
            if (this.inSueldo) this.inSueldo.value = "";
        }
    }

    set controlador(c: any) {
        if (this.btnAceptar) this.btnAceptar.onclick = () => c.aceptar();
        if (this.btnCancelar) this.btnCancelar.onclick = () => c.cancelar();
    }
}