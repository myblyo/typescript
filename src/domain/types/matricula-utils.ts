import type { EstadoMatricula } from "./matricula.ts";

export function generarReporte(estado: EstadoMatricula): string {
    switch (estado.tipo) {
        case "ACTIVA":
        return `Matrícula activa con ${estado.asignaturas.length} asignaturas`;

        case "SUSPENDIDA":
        return `Matrícula suspendida por: ${estado.motivo}`;

        case "FINALIZADA":
        return `Matrícula finalizada con nota media ${estado.notaMedia}`;

        default:{
            const _exhaustivoCheck: never = estado;
            throw new Error(`Estado de matrícula no manejado: ${_exhaustivoCheck}`);
        }
    }
}