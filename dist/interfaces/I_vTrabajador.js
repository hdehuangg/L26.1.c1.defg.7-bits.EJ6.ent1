export default class Cl_vTrabajador {
  constructor() {
    this.inNombre = document.getElementById("trabajador_inNombre");
    this.inSueldo = document.getElementById("trabajador_inCosto");
    this.btAceptar = document.getElementById("trabajador_btAceptar");
    this.btCancelar = document.getElementById("trabajador_btCancelar");
    
    this.modal = new bootstrap.Modal(document.getElementById("articulo"));
  }

  
  get nombre() {
    return this.inNombre.value;
  }

  get sueldo() {
    return +this.inSueldo.value;
  }

  mostrar() {
    this.modal.show();
  }

  ocultar() {
    this.modal.hide();
  }

  onAceptar(callback) {
    this.btAceptar.onclick = () => callback();
  }

  onCancelar(callback) {
    this.btCancelar.onclick = () => callback();
  }
}