import { Deporte } from "./Deporte";
import { Equipo } from "./Equipo";

export class Basquet extends Deporte {
  constructor() {
    super("Básquet", 5);
  }

  validar(equipo: Equipo): boolean {
    const esValido = equipo.cantidadJugadores === this.maxPorEquipo;
    if (!esValido) {
      console.warn(
        `[WARN] El equipo ${equipo.nombre} no tiene exactamente 5 jugadores y no es válido para Básquet.`
      );
    }
    return esValido;
  }
}
