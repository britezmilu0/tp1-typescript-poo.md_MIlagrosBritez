import { Jugador } from "./models/Jugador";
import { Equipo } from "./models/Equipo";
import { Futbol } from "./models/Futbol";
import { Basquet } from "./models/Basquet";
import { Torneo } from "./models/Torneo";

console.log("--- Inicio de Pruebas ---");

// 1. Creación de deportes
const futbol = new Futbol();
const basquet = new Basquet();

// 2. Creación de equipos y jugadores
// --- Equipos de Fútbol ---
const equipoFutbol1 = new Equipo("Los Galácticos");
const equipoFutbol2 = new Equipo("Los Invencibles");

for (let i = 1; i <= 11; i++) {
  equipoFutbol1.agregarJugador(new Jugador(`f1-${i}`, `Jugador F1-${i}`, 25));
  equipoFutbol2.agregarJugador(new Jugador(`f2-${i}`, `Jugador F2-${i}`, 22));
}

// 3. Demostrar encapsulamiento y validación de jugadores
console.log(`\n--- Encapsulamiento y jugadores duplicados ---`);
const jugadorDuplicado = new Jugador("f1-1", "Jugador Duplicado", 30);
equipoFutbol1.agregarJugador(jugadorDuplicado); // Debería mostrar un mensaje de advertencia

// --- Equipos de Básquet ---
const equipoBasquet1 = new Equipo("Los Titanes");
const equipoBasquet2 = new Equipo("Las Águilas");

for (let i = 1; i <= 5; i++) {
  equipoBasquet1.agregarJugador(new Jugador(`b1-${i}`, `Jugador B1-${i}`, 28));
  equipoBasquet2.agregarJugador(new Jugador(`b2-${i}`, `Jugador B2-${i}`, 24));
}

// 4. Creación del torneo
const miTorneo = new Torneo("t-01", "Copa TypeScript");

// 5. Programación de partidos
console.log(`\n--- Programando partidos ---`);
const partidoFutbol = miTorneo.programarPartido(
  equipoFutbol1,
  equipoFutbol2,
  futbol
);
const partidoBasquet = miTorneo.programarPartido(
  equipoBasquet1,
  equipoBasquet2,
  basquet
);

// 6. Demostrar validación de equipos incorrectos (polimorfismo)
const equipoInvalidoFutbol = new Equipo("Equipo Invalido");
equipoInvalidoFutbol.agregarJugador(new Jugador("inv-1", "Solo Uno", 20));
const partidoInvalido = miTorneo.programarPartido(
  equipoInvalidoFutbol,
  equipoFutbol2,
  futbol
); // Debería fallar la validación

// 7. Jugar partidos y mostrar resultados
console.log(`\n--- Jugando partidos ---`);
if (partidoFutbol) {
  partidoFutbol.jugar();
}
if (partidoBasquet) {
  partidoBasquet.jugar();
}
if (partidoInvalido) {
  partidoInvalido.jugar();
}

// 8. Listar partidos
console.log(`\n--- Partidos del Torneo ---`);
miTorneo.listarPartidos().forEach((partido) => console.log(partido));

console.log("\n--- Fin de Pruebas ---");
