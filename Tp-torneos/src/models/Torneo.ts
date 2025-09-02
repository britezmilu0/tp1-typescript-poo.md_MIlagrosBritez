import { IIdentificable } from "../interfaces/IIdentificable";
import { Partido } from "./Partido";
import { Equipo } from "./Equipo";
import { Deporte } from "./Deporte";

export class Torneo implements IIdentificable {
  readonly id: string;
  nombre: string;
  private partidos: Partido[] = [];

  constructor(id: string, nombre: string) {
    this.id = id;
    this.nombre = nombre;
  }

  programarPartido(
    local: Equipo,
    visitante: Equipo,
    deporte: Deporte
  ): Partido | null {
    try {
      const nuevoPartido = new Partido(
        `${this.partidos.length + 1}`,
        local,
        visitante,
        deporte
      );
      this.partidos.push(nuevoPartido);
      console.log(`Partido programado: ${nuevoPartido.toString()}`);
      return nuevoPartido;
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : String(error);
      console.error(
        `[ERROR] No se pudo programar el partido. Motivo: ${errorMsg}`
      );
      return null;
    }
  }

  listarPartidos(): string[] {
    return this.partidos.map((p) => p.toString());
  }

  buscarPartido(id: string): Partido | undefined {
    return this.partidos.find((p) => p.id === id);
  }
}
