export default class Cl_vTrabajador {
  constructor() {
    this.innombre = document.getElementById("trabajador_innombre");
    this.insueldo = document.getElementById("trabajador_insueldo");
    this.btCancelar = document.getElementById("articulo_btCancelar");
    this.btAceptar = document.getElementById("articulo_btAceptar");
    
    const elementoModal = document.getElementById("articulo");
    this.modal = new bootstrap.Modal(elementoModal);
    this.mostrar();
  }

  get nombre() {
    return this.innombre.value;
  }

  set nombre(nombre) {
    this.innombre.value = nombre;
  }

  get sueldo() {
    return +this.insueldo.value;
  }

  set sueldo(sueldo) {
    this.insueldo.value = sueldo.toString();
  }

  mostrar() {
    this.modal.show();
  }

  ocultar() {
    this.modal.hide();
  }
}