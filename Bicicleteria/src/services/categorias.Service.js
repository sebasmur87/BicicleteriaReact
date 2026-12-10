
const API_URL = 'http://localhost:3000/api/categorias';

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
                ...(datos ? {
                    'Content-Type': 'application/json'
                } : {})
            },
            ...(datos ? {
                body: JSON.stringify(datos)
            } : {})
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

// Consultar categorías activas
export async function listarCategoriasAPI() {
    return (await solicitar()).categorias;
}

// Consultar categorías activas e inactivas
export async function listarCategoriasAdministracionAPI() {
    return (await solicitar('/administracion')).categorias;
}

// Registrar categoría
export async function crearCategoriaAPI(datos) {
    return (await solicitar('', 'POST', datos)).categoria;
}

// Actualizar categoría
export async function actualizarCategoriaAPI(id, datos) {
    return (await solicitar(`/${id}`, 'PUT', datos)).categoria;
}

// Desactivar categoría
export async function desactivarCategoriaAPI(id) {
    return solicitar(`/${id}`, 'DELETE');
}

// Reactivar categoría
export async function reactivarCategoriaAPI(id) {
    return solicitar(`/${id}/reactivar`, 'PATCH');
}
