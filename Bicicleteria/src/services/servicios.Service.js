
const API_URL = 'http://localhost:3000/api/servicios';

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

async function solicitar(ruta = '', metodo = 'GET', datos) {
    let respuesta;

    try {
        respuesta = await fetch(`${API_URL}${ruta}`, {
            method: metodo,
            headers: {
                Authorization: `Bearer ${obtenerToken()}`,
                ...(datos ? { 'Content-Type': 'application/json' } : {})
            },
            ...(datos ? { body: JSON.stringify(datos) } : {})
        });
    } catch (error) {
        if (error.message === 'Debes iniciar sesión') {
            throw error;
        }

        throw new Error('No se pudo conectar con el backend');
    }

    const resultado = await respuesta.json().catch(() => ({}));

    if (!respuesta.ok) {
        throw new Error(
            resultado.mensaje || `Error HTTP ${respuesta.status}`
        );
    }

    return resultado;
}

// Listar servicios activos o todos los servicios para el administrador
export async function listarServiciosAPI(esAdmin = false) {
    const ruta = esAdmin ? '/administracion' : '';

    return (await solicitar(ruta)).servicios;
}

// Registrar servicio
export async function crearServicioAPI(datos) {
    return (await solicitar('', 'POST', datos)).servicio;
}

// Actualizar servicio
export async function actualizarServicioAPI(id, datos) {
    return (await solicitar(`/${id}`, 'PUT', datos)).servicio;
}

// Desactivar servicio
export async function desactivarServicioAPI(id) {
    return solicitar(`/${id}`, 'DELETE');
}

// Reactivar servicio
export async function reactivarServicioAPI(id) {
    return (await solicitar(`/${id}/reactivar`, 'PATCH')).servicio;
}
