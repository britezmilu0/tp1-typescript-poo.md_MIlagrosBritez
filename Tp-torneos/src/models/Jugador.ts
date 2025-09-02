import { IIdentificable } from "../interfaces/IIdentificable";

export class Jugador implements IIdentificable {
  readonly id: string;
  nombre: string;
  edad: number;
  posicion?: string; // Propiedad opcional

  constructor(id: string, nombre: string, edad: number, posicion?: string) {
    this.id = id;
    this.nombre = nombre;
    this.edad = edad;
    this.posicion = posicion;
  }

  toString(): string {
    return `${this.nombre} (${this.edad} años, Posición: ${
      this.posicion || "N/A"
    })`;
  }
}
