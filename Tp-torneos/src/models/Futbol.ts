import { Deporte } from "./Deporte";
import { Equipo } from "./Equipo";

export class Futbol extends Deporte {
  constructor() {
    super("Fútbol", 11);
  }

  validar(equipo: Equipo): boolean {
    const esValido = equipo.cantidadJugadores === this.maxPorEquipo;
    if (!esValido) {
      console.warn(
        `[WARN] El equipo ${equipo.nombre} no tiene exactamente 11 jugadores y no es válido para Fútbol.`
      );
    }
    return esValido;
  }
}
