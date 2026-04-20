function generarReporte(estado) {
    switch (estado.tipo) {
        case "ACTIVA":
            return `Matrícula activa con ${estado.asignaturas.length} asignaturas`;
        case "SUSPENDIDA":
            return `Matrícula suspendida por: ${estado.motivo}`;
        case "FINALIZADA":
            return `Matrícula finalizada con nota media ${estado.notaMedia}`;
        default:
            return "Estado desconocido";
    }
}
export default generarReporte;
