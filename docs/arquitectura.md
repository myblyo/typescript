# Arquitectura del sistema

## Modelo de datos

Se han utilizado interfaces en TypeScript para definir el dominio del sistema (Estudiante, Asignatura), ya que permiten definir estructuras de objetos de forma clara y extensible.

## Interfaces vs Type

Se ha elegido `interface` en lugar de `type` para entidades del dominio porque:
- Permiten extensión mediante `extends`
- Son más legibles en modelos orientados a objetos
- Se alinean mejor con estructuras de entidades persistentes

## Uniones discriminadas

Se ha utilizado una unión discriminada (`EstadoMatricula`) porque:
- Permite modelar estados exclusivos de una entidad
- Facilita el control de flujo con `switch`
- Mejora la seguridad de tipos en tiempo de compilación

## Genéricos en API

El uso de genéricos `<T>` en `obtenerRecurso<T>` permite:
- Reutilizar la lógica de acceso a datos
- Mantener tipado fuerte sin duplicar código
- Adaptar la función a cualquier tipo de entidad del sistema