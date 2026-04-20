const numeros: number[] = [10, 12 , 11, 13, 50];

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


// Calcula la desviación estándar
function calcularDesviacion(array: number[]): number | null {
    if (array.length === 0) {
        return null;
    }
    const media = calcularMedia(array);

    const suma = array.reduce((acc, val) => {
        return acc + Math.pow(val - media, 2);
    }, 0);

    return Math.sqrt(suma / array.length);
}

// Filtra valores atípicos
function filtrarAtipicos(
    array: number[],
    limite: number
    ): number[] {
    if (array.length === 0) return [];

    const media = calcularMedia(array);
    const desviacion = calcularDesviacion(array);

    if (desviacion === null) return [];

    return array.filter((valor) => {
        return Math.abs(valor - media) <= limite * desviacion;
    });
}

console.log(filtrarAtipicos(numeros, 2)); 
