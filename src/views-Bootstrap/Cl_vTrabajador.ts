declare var bootstrap: any;
export default class Cl_vTrabajador {
  innombre: HTMLInputElement;
  insueldo: HTMLInputElement;
  btCancelar: HTMLButtonElement;
  btAceptar: HTMLButtonElement;
  modal: any;
  constructor() {
    this.innombre = document.getElementById("trabajador_innombre") as HTMLInputElement;
    this.insueldo = document.getElementById("trabajador_insueldo") as HTMLInputElement;
    this.btCancelar = document.getElementById(
      "articulo_btCancelar",
    ) as HTMLButtonElement;
    this.btAceptar = document.getElementById(
      "articulo_btAceptar",
    ) as HTMLButtonElement;
    const elementoModal = document.getElementById("articulo");

    this.modal = new bootstrap.Modal(elementoModal);
    this.mostrar();
  }
  get nombre(): string {
    return +this.innombre.value;
  }
  set nombre(nombre: string) {
    this.innombre.value = nombre.toString();
  }
  get sueldo(): number {
    return +this.insueldo.value;
  }
  set sueldo(sueldo: number) {
    this.insueldo.value = sueldo.toString();
  }
  mostrar(): void {
    this.modal.show();
  }
  ocultar(): void {
    this.modal.hide();
  }
}
