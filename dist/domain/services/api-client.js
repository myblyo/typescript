export class ApiClient {
    async obtenerRecurso(endpoint) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const fakeData = {};
                resolve({
                    data: fakeData,
                    status: 200,
                    message: `Datos obtenidos de ${endpoint}`,
                });
            }, 500);
        });
    }
}
