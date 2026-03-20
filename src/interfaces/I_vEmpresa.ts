export interface I_vEmpresa {
  onNuevoArticulo(callback: () => void): void;
  reportar(totalSueldos: number, totalTrabajadores: number, nombre: string): void;
}