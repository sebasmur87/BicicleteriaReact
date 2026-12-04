
const API_URL = "http://localhost:3000/api/recuperacion";

// Solicitar recuperación de contraseña
export async function solicitarRecuperacionAPI(correo) {
  let respuesta;

  try {
    respuesta = await fetch(`${API_URL}/solicitar`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ correo })
    });
  } catch {
    throw new Error("No se pudo conectar con el servidor.");
  }

  const resultado = await respuesta.json().catch(() => ({}));

  if (!respuesta.ok) {
    throw new Error(
      resultado.mensaje || "No se pudo solicitar la recuperación."
    );
  }

  return resultado;
}

// Restablecer contraseña usando el token
export async function restablecerPasswordAPI(token, nuevaPassword) {
  let respuesta;

  try {
    respuesta = await fetch(`${API_URL}/restablecer`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ token, nuevaPassword })
    });
  } catch {
    throw new Error("No se pudo conectar con el servidor.");
  }

  const resultado = await respuesta.json().catch(() => ({}));

  if (!respuesta.ok) {
    throw new Error(
      resultado.mensaje || "No se pudo restablecer la contraseña."
    );
  }

  return resultado;
}
