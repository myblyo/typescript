export interface RespuestaAPI<T> {
    data: T;
    status: number;
    message: string;
}

export class ApiClient {
    async obtenerRecurso<T>(endpoint: string): Promise<RespuestaAPI<T>> {
        return new Promise((resolve) => {
        setTimeout(() => {
            const fakeData = {} as T;

            resolve({
            data: fakeData,
            status: 200,
            message: `Datos obtenidos de ${endpoint}`,
            });
        }, 500);
        });
    }
}

