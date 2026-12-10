
const API_URL = 'http://localhost:3000/api/ventas';

// Obtener token de la sesión
function obtenerToken() {
    try {
        const sesion = JSON.parse(
            sessionStorage.getItem('sesionBici') || 'null'
        );

        if (!sesion?.token) {
            throw new Error('Debes iniciar sesión');
        }

        return sesion.token;

    } catch {
        throw new Error('Debes iniciar sesión');
    }
}

// Función general para realizar peticiones
async function solicitarAPI(url, opciones = {}) {
    let respuesta;

    try {
        respuesta = await fetch(url, {
            ...opciones,
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${obtenerToken()}`,
                ...opciones.headers
            }
        });

    } catch {
        throw new Error('No se pudo conectar con el servidor');
    }

    const resultado = await respuesta.json().catch(() => ({}));

    if (!respuesta.ok) {
        throw new Error(
            resultado.mensaje || 'Ocurrió un error en la solicitud'
        );
    }

    return resultado;
}

// Registrar compra desde el catálogo
export async function comprarAPI(productos) {
    return await solicitarAPI(`${API_URL}/comprar`, {
        method: 'POST',
        body: JSON.stringify({ productos })
    });
}

// Consultar todas las ventas
export async function listarVentasAPI() {
    return await solicitarAPI(API_URL);
}

// Actualizar estado de una venta
export async function actualizarEstadoVentaAPI(id, estado) {
    return await solicitarAPI(`${API_URL}/${id}/estado`, {
        method: 'PATCH',
        body: JSON.stringify({ estado })
    });
}

// Activar o desactivar una venta
export async function cambiarActivoVentaAPI(id, activo) {
    return await solicitarAPI(`${API_URL}/${id}/activo`, {
        method: 'PATCH',
        body: JSON.stringify({ activo })
    });
}
