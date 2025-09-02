import { ICompetidor } from "../interfaces/ICompetidor";
import { Jugador } from "./Jugador";

export class Equipo implements ICompetidor {
  nombre: string;
  private jugadores: Jugador[] = []; // Encapsulamiento: la lista es privada

  constructor(nombre: string) {
    this.nombre = nombre;
  }

  agregarJugador(jugador: Jugador): void {
    const jugadorExistente = this.jugadores.find((j) => j.id === jugador.id);
    if (!jugadorExistente) {
      this.jugadores.push(jugador);
    } else {
      console.warn(
        `[WARN] El jugador con id ${jugador.id} ya existe en el equipo ${this.nombre}.`
      );
    }
  }

  listarIntegrantes(): string[] {
    return this.jugadores.map((j) => j.nombre);
  }

  get cantidadJugadores(): number {
    return this.jugadores.length;
  }

  get jugadoresArray(): Jugador[] {
    return this.jugadores;
  }

  toString(): string {
    return `Equipo ${this.nombre} (${this.cantidadJugadores} jugadores)`;
  }
}
