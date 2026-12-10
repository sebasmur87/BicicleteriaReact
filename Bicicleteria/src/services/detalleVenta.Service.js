
const API_URL = 'http://localhost:3000/api/detalle-venta';

// Obtener token de la sesión
function obtenerToken() {

    try {

        const sesion = JSON.parse(
            sessionStorage.getItem('sesionBici') || 'null'
        );

        if (!sesion?.token) {
            throw new Error('Debes iniciar sesión.');
        }

        return sesion.token;

    } catch (error) {

        throw new Error(
            error.message || 'No se pudo obtener la sesión.'
        );
    }
}

// Procesar respuesta del servidor
async function procesarRespuesta(respuesta) {

    const datos = await respuesta.json();

    if (!respuesta.ok) {

        throw new Error(
            datos.mensaje || 'Ocurrió un error en la solicitud.'
        );
    }

    return datos;
}

// Consultar todos los detalles de venta
export async function listarTodosDetalleVentaAPI() {

    const respuesta = await fetch(API_URL, {

        method: 'GET',

        headers: {
            'Authorization': `Bearer ${obtenerToken()}`,
            'Content-Type': 'application/json'
        }

    });

    return await procesarRespuesta(respuesta);
}

// Consultar detalles por ID de venta
export async function listarDetalleVentaAPI(idVenta) {

    const respuesta = await fetch(
        `${API_URL}/venta/${idVenta}`,
        {
            method: 'GET',

            headers: {
                'Authorization': `Bearer ${obtenerToken()}`,
                'Content-Type': 'application/json'
            }
        }
    );

    return await procesarRespuesta(respuesta);
}
