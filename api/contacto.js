/* global process */
// Función serverless de Vercel: recibe el formulario de contacto y lo envía por mail con Resend.
// Variables de entorno: RESEND_API_KEY y EMAIL_TO (obligatorias), EMAIL_FROM (opcional).

const LIMITS = { name: 100, email: 200, message: 5000 }

const clean = (value) => (typeof value === "string" ? value.trim() : "")

export default async function handler(req, res) {
    if (req.method !== "POST") {
        res.setHeader("Allow", "POST")
        return res.status(405).json({ message: "Método no permitido" })
    }

    let body
    try {
        body = req.body || {}
    } catch {
        return res.status(400).json({ message: "Datos inválidos" })
    }

    // Campo trampa: si viene relleno es un bot, se responde OK sin enviar nada
    if (clean(body.honeypot)) {
        return res.status(200).json({ message: "Mensaje enviado" })
    }

    const name = clean(body.name)
    const email = clean(body.email)
    const message = clean(body.message)

    if (!name || !email || !message) {
        return res.status(400).json({ message: "Completá todos los campos" })
    }
    if (name.length > LIMITS.name || email.length > LIMITS.email || message.length > LIMITS.message) {
        return res.status(400).json({ message: "El mensaje es demasiado largo" })
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ message: "El correo no es válido" })
    }

    const { RESEND_API_KEY, EMAIL_TO, EMAIL_FROM } = process.env
    if (!RESEND_API_KEY || !EMAIL_TO) {
        console.error("Faltan las variables RESEND_API_KEY o EMAIL_TO")
        return res.status(500).json({ message: "El formulario no está disponible en este momento" })
    }

    try {
        const response = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${RESEND_API_KEY}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                from: EMAIL_FROM || "Notificador Dicor <onboarding@resend.dev>",
                to: EMAIL_TO,
                reply_to: email,
                subject: "📬 Nuevo mensaje desde el formulario de la página",
                text: `Nuevo mensaje de ${name} (${email}):\n\n${message}`,
            }),
        })

        if (!response.ok) {
            console.error("Resend rechazó el envío:", response.status, await response.text())
            return res.status(502).json({ message: "No pudimos enviar el mensaje. Escribinos por WhatsApp." })
        }
    } catch (error) {
        console.error("Error al conectar con Resend:", error)
        return res.status(502).json({ message: "No pudimos enviar el mensaje. Escribinos por WhatsApp." })
    }

    return res.status(200).json({ message: "Mensaje enviado" })
}
