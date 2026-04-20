export interface Estudiante {
    readonly id: number;
    nombre: string;
    edad: number;
    carrera: string;
    email: string;
}

export type Asignatura = {
    readonly id: number;
    nombre: string;
    creditos: number;
};