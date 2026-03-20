export default class Cl_vEmpresaBootstrap {
    vista;
    btnAgregar;
    lblTotalSueldos;
    lblTotalTrabajadores;
    lblNombreUltimo;
    constructor() {
        this.vista = document.getElementById("mainView");
        this.btnAgregar = document.getElementById("btnAgregar");
        this.lblTotalSueldos = document.getElementById("lblTotalSueldos");
        this.lblTotalTrabajadores = document.getElementById("lblTotalTrabajadores");
        this.lblNombreUltimo = document.getElementById("lblNombreUltimo");
    }
    mostrar() {
        if (this.vista)
            this.vista.style.display = "block";
    }
    ocultar() {
        if (this.vista)
            this.vista.style.display = "none";
    }
    reportar(totalSueldos, totalTrabajadores, nombre) {
        if (this.lblTotalSueldos)
            this.lblTotalSueldos.innerHTML = totalSueldos.toFixed(2);
        if (this.lblTotalTrabajadores)
            this.lblTotalTrabajadores.innerHTML = totalTrabajadores.toString();
        if (this.lblNombreUltimo)
            this.lblNombreUltimo.innerHTML = nombre;
    }
    set controlador(c) {
        if (this.btnAgregar)
            this.btnAgregar.onclick = () => c.agregarTrabajador();
    }
}
