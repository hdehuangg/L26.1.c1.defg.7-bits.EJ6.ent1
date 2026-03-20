export default class Cl_vEmpresa {
  vista: HTMLElement;
  btnAgregar: HTMLElement;
  lblTotalSueldos: HTMLElement;
  lblTotalTrabajadores: HTMLElement;
  lblNombreUltimo: HTMLElement;
  constructor() {
    this.vista = document.getElementById(
      "body_Vista",
    ) as HTMLButtonElement;
    this.btnAgregar = document.getElementById(
      "body_btnAgregar",
    ) as HTMLButtonElement;
    this.lblTotalSueldos = document.getElementById(
      "body_lblTotalSueldos",
    ) as HTMLInputElement;
    this.lblTotalTrabajadores = document.getElementById(
      "body_lblTotalTrabajador",
    ) as HTMLInputElement;
    this.lblNombreUltimo = document.getElementById(
      "body_lblNombreUñtimo",
    ) as HTMLInputElement;
  }
  reportar({ TotalSueldos, TotalTrabajadores, NombreUltimo }: { TotalSueldos: number, TotalTrabajadores: number, NombreUltimo: string }): void {
    this.lblTotalSueldos!.innerHTML = `${TotalSueldos}`;
    this.lblTotalTrabajadores!.innerHTML = `${TotalTrabajadores}`;
    this.lblNombreUltimo!.innerHTML = `${NombreUltimo}`;  
  }
}
