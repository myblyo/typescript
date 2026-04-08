const numeros: number[] = [10, 20, 30, 40, 50];

function calcularMedia(array: number[]): number {
    if (array.length === 0) {
        throw new Error("El array no puede estar vacío");
    }
    const suma = array.reduce((acc, val) => acc + val, 0);
    return suma / array.length;
}

const media = calcularMedia(numeros);
console.log(`La media es: ${media}`);


function calcularMediana(array: number[]): number {
    if (array.length === 0) {
        throw new Error("El array no puede estar vacío");
    }

    // 1. Ordenar el array
    const ordenado = [...array].sort((a, b) => a - b);

    const mitad = Math.floor(ordenado.length / 2);

    // 2. Si es impar
    if (ordenado.length % 2 !== 0) {
        return ordenado[mitad]!;
    }

    // 3. Si es par
    return (ordenado[mitad - 1]! + ordenado[mitad]!) / 2;
}

const mediana = calcularMediana(numeros);
console.log(`La mediana es: ${mediana}`);

function filtrarAtipicos (array: number[]): number[] {
    if (array.length === 0) {
        throw new Error("El array no puede estar vacío");
    }

    const media = calcularMedia(array);
    const desviacionEstandar = Math.sqrt(array.reduce((acc, val) => acc + Math.pow(val - media, 2), 0) / array.length);

    return array.filter((val) => Math.abs(val - media) <= 2 * desviacionEstandar);
}

const atipicos = filtrarAtipicos(numeros);
console.log(`Los números no atípicos son: ${atipicos.join(", ")}`);