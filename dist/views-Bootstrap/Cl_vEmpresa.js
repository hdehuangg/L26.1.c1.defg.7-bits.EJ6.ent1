export default class Cl_vEmpresa {
  constructor() {
    this.vista = document.getElementById("body_Vista");
    this.btnAgregar = document.getElementById("body_btnAgregar");
    this.lblTotalSueldos = document.getElementById("body_lblTotalSueldos");
    this.lblTotalTrabajadores = document.getElementById("body_lblTotalTrabajador");
    this.lblNombreUltimo = document.getElementById("body_lblNombreUñtimo");
  }

  reportar({ TotalSueldos, TotalTrabajadores, NombreUltimo }) {
    this.lblTotalSueldos.innerHTML = `${TotalSueldos}`;
    this.lblTotalTrabajadores.innerHTML = `${TotalTrabajadores}`;
    this.lblNombreUltimo.innerHTML = `${NombreUltimo}`;
  }
}