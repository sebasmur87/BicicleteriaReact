
const API_URL = 'http://localhost:3000/api/ordenes';

// Obtener token de sesión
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
        throw new Error('No se encontró una sesión válida');
    }
}

// Configuración de las solicitudes
function obtenerConfiguracion(metodo = 'GET', datos = null) {
    const configuracion = {
        method: metodo,
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${obtenerToken()}`
        }
    };

    if (datos) {
        configuracion.body = JSON.stringify(datos);
    }

    return configuracion;
}

// Procesar respuesta
async function procesarRespuesta(respuesta) {
    const datos = await respuesta.json().catch(() => ({}));

    if (!respuesta.ok) {
        throw new Error(datos.mensaje || 'Error en la solicitud');
    }

    return datos;
}

// =====================================
// FUNCIONES ADMINISTRADOR Y EMPLEADO
// =====================================

// Listar todas las órdenes
export async function listarOrdenesAPI() {
    const respuesta = await fetch(
        API_URL,
        obtenerConfiguracion()
    );

    return procesarRespuesta(respuesta);
}

// Obtener clientes, empleados y servicios
export async function obtenerOpcionesOrdenAPI() {
    const respuesta = await fetch(
        `${API_URL}/opciones`,
        obtenerConfiguracion()
    );

    return procesarRespuesta(respuesta);
}

// Crear orden
export async function crearOrdenAPI(datos) {
    const respuesta = await fetch(
        API_URL,
        obtenerConfiguracion('POST', datos)
    );

    return procesarRespuesta(respuesta);
}

// Actualizar orden
export async function actualizarOrdenAPI(id, datos) {
    const respuesta = await fetch(
        `${API_URL}/${id}`,
        obtenerConfiguracion('PUT', datos)
    );

    return procesarRespuesta(respuesta);
}

// Activar o desactivar orden
export async function cambiarEstadoOrdenAPI(id, activo) {
    const respuesta = await fetch(
        `${API_URL}/${id}/estado`,
        obtenerConfiguracion('PATCH', { activo })
    );

    return procesarRespuesta(respuesta);
}

// =====================================
// FUNCIONES DEL CLIENTE
// =====================================

// Consultar servicios disponibles
export async function listarServiciosClienteAPI() {
    const respuesta = await fetch(
        `${API_URL}/servicios`,
        obtenerConfiguracion()
    );

    return procesarRespuesta(respuesta);
}

// Consultar mis órdenes
export async function listarMisOrdenesAPI() {
    const respuesta = await fetch(
        `${API_URL}/mis-ordenes`,
        obtenerConfiguracion()
    );

    return procesarRespuesta(respuesta);
}

// Agendar un servicio
export async function agendarServicioAPI(datos) {
    const respuesta = await fetch(
        `${API_URL}/cliente`,
        obtenerConfiguracion('POST', datos)
    );

    return procesarRespuesta(respuesta);
}
