
const API_URL = 'http://localhost:3000/api/clientes';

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

// Consultar solamente clientes activos
export async function listarClientesAPI() {
    return (await solicitar()).clientes;
}

// Consultar todos los clientes para la administración
export async function listarClientesAdministracionAPI() {
    return (await solicitar('/administracion')).clientes;
}

// Actualizar cliente
export async function actualizarClienteAPI(id, datos) {
    return (await solicitar(`/${id}`, 'PUT', datos)).cliente;
}

// Desactivar cliente
export async function desactivarClienteAPI(id) {
    return solicitar(`/${id}`, 'DELETE');
}

// Reactivar cliente
export async function reactivarClienteAPI(id) {
    return (await solicitar(`/${id}/reactivar`, 'PATCH')).cliente;
}
