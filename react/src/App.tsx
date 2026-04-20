import { useEffect, useState } from "react";
import { ApiClient } from "../../src/domain/services/api-client";
import type { EstadoMatricula } from "../../src/domain/types/matricula";
import type { Estudiante } from "../../src/domain/types/universidad";
import { generarReporte } from "../../src/domain/types/matricula-utils";

function App() {
  const [estudiantes, setEstudiantes] = useState<Estudiante[]>([]);

  useEffect(() => {
    const api = new ApiClient();

    api.obtenerRecurso<Estudiante[]>("/estudiantes").then((res) => {
      setEstudiantes(res.data);
    });
  }, []);

  // 🧠 ejemplo de unión discriminada
  const estado: EstadoMatricula = {
    tipo: "ACTIVA",
    asignaturas: [],
  };

  return (
    <div>
      <h1>Sistema Universitario</h1>

      <h2>Estudiantes (debug)</h2>
      <pre>{JSON.stringify(estudiantes, null, 2)}</pre>

      <h2>Matrícula</h2>
      <p>{generarReporte(estado)}</p>
    </div>
  );
}

export default App;