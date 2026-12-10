
const API_URL = 'http://localhost:3000/api/productos';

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

// Consultar productos según el rol
export async function listarProductosAPI(esAdmin = false) {
    const ruta = esAdmin ? '/administracion' : '';

    return (await solicitar(ruta)).productos;
}

// Registrar producto
export async function crearProductoAPI(datos) {
    return (await solicitar('', 'POST', datos)).producto;
}

// Actualizar producto
export async function actualizarProductoAPI(id, datos) {
    return (await solicitar(`/${id}`, 'PUT', datos)).producto;
}

// Desactivar producto
export async function desactivarProductoAPI(id) {
    return solicitar(`/${id}`, 'DELETE');
}

// Reactivar producto
export async function reactivarProductoAPI(id) {
    return solicitar(`/${id}/reactivar`, 'PATCH');
}

// Consultar catálogo público sin token
export async function listarCatalogoAPI() {
    let respuesta;

    try {
        respuesta = await fetch(`${API_URL}/catalogo`);
    } catch {
        throw new Error('No se pudo conectar con el servidor');
    }

    const resultado = await respuesta.json().catch(() => ({}));

    if (!respuesta.ok) {
        throw new Error(
            resultado.mensaje || 'Error al consultar el catálogo'
        );
    }

    return resultado.productos;
}
