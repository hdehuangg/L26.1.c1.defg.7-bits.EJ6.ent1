export default class Cl_vTrabajadorBootstrap {
    vista;
    inNombre;
    inSueldo;
    btnAceptar;
    btnCancelar;
    constructor() {
        this.vista = document.getElementById("secView");
        this.inNombre = document.getElementById("inNombre");
        this.inSueldo = document.getElementById("inSueldo");
        this.btnAceptar = document.getElementById("btnAceptar");
        this.btnCancelar = document.getElementById("btnCancelar");
    }
    get nombre() { return this.inNombre?.value || ""; }
    get sueldo() { return Number(this.inSueldo?.value); }
    mostrar() { if (this.vista)
        this.vista.style.display = "block"; }
    ocultar() { if (this.vista)
        this.vista.style.display = "none"; }
    set controlador(c) {
        if (this.btnAceptar)
            this.btnAceptar.onclick = () => c.aceptar();
        if (this.btnCancelar)
            this.btnCancelar.onclick = () => c.cancelar();
    }
}
