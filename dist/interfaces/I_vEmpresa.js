export default class Cl_vEmpresa {
  constructor() {
    this.btnAgregar = document.getElementById("body_btNuevoArticulo");
    this.lblTotalSueldos = document.getElementById("body_lblTotalSueldos");
    this.lblTotalTrabajadores = document.getElementById("body_lblTotalTrabajador");
    this.lblNombreUltimo = document.getElementById("body_lblNombreUltimo");
  }
  onNuevoArticulo(callback) {
    this.btnAgregar.onclick = () => callback();
  }

  reportar(totalSueldos, totalTrabajadores, nombre) {
    this.lblTotalSueldos.innerHTML = totalSueldos;
    this.lblTotalTrabajadores.innerHTML = totalTrabajadores;
    this.lblNombreUltimo.innerHTML = nombre;
  }
}