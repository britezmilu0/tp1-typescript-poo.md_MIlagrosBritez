import { IIdentificable } from "../interfaces/IIdentificable";
import { Equipo } from "./Equipo";
import { Deporte } from "./Deporte";
import { Resultado } from "./Resultado";

export class Partido implements IIdentificable {
  readonly id: string;
  local: Equipo;
  visitante: Equipo;
  deporte: Deporte;
  private _resultado?: Resultado; // Encapsulamiento

  constructor(id: string, local: Equipo, visitante: Equipo, deporte: Deporte) {
    if (local.nombre === visitante.nombre) {
      throw new Error(
        "El equipo local no puede ser el mismo que el visitante."
      );
    }
    this.id = id;
    this.local = local;
    this.visitante = visitante;
    this.deporte = deporte;
  }

  jugar(): void {
    const equiposValidos =
      this.deporte.validar(this.local) && this.deporte.validar(this.visitante);
    if (!equiposValidos) {
      console.error(
        `[ERROR] El partido no puede jugarse. Los equipos no cumplen con los requisitos del deporte.`
      );
      return;
    }

    // Simulación de un resultado aleatorio
    const golesLocal = Math.floor(Math.random() * 5);
    const golesVisitante = Math.floor(Math.random() * 5);
    this._resultado = new Resultado(golesLocal, golesVisitante);
    console.log(
      `¡Partido jugado! ${this.local.nombre} vs ${this.visitante.nombre}.`
    );
  }

  get resultado(): Resultado | undefined {
    return this._resultado;
  }

  toString(): string {
    const resultadoStr = this._resultado
      ? ` - Resultado: ${this._resultado.toString()}`
      : " (Pendiente)";
    return `Partido: ${this.local.nombre} vs ${this.visitante.nombre} (${this.deporte.nombre})${resultadoStr}`;
  }
}
