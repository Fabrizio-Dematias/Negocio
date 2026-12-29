import { useState } from "react"
import { Mail, Phone, MapPin } from "lucide-react"
import { toast } from "react-toastify"
import Reveal from "../components/Reveal"
import { EMAIL, HOURS, PHONE, PHONE_LINK } from "../data/contact"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    honeypot: "", // campo trampa para bots
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (isSubmitting) return

    setIsSubmitting(true)

    try {
      const response = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      // Límite de envíos del firewall de Vercel: la respuesta no es JSON
      if (response.status === 429) {
        toast.error("Demasiados intentos, probá en unos minutos")
        return
      }

      const data = await response.json()

      if (!response.ok) {
        toast.error(data.message || "Hubo un error al enviar el mensaje")
        return
      }

      toast.success("Mensaje enviado correctamente")
      setFormData({ name: "", email: "", message: "", honeypot: "" })

    } catch (error) {
      console.error("Error al enviar el formulario:", error)
      toast.error("Hubo un error al enviar el mensaje")
    } finally {
      setIsSubmitting(false)
    }
  }

  const info = [
    { icon: Phone, title: "Teléfono", value: <a href={PHONE_LINK} className="hover:text-brand">{PHONE}</a>, note: HOURS },
    { icon: Mail, title: "Email", value: <a href={`mailto:${EMAIL}`} className="break-all hover:text-brand">{EMAIL}</a>, note: "Respuesta en 24 horas" },
    { icon: MapPin, title: "Ubicación", value: "Córdoba Capital, Argentina", note: "Envíos a todo el país" },
  ]

  return (
    <div className="wrap pb-20 pt-12 sm:pt-16">
      <p className="eyebrow mb-4">Contacto</p>
      <h1 className="page-title mb-10">Hablemos de tu repuesto.</h1>

      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal className="card p-6 sm:p-8">
          <h2 className="mb-6 text-xl font-bold">Envianos un mensaje</h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Honeypot - invisible para humanos, los bots lo rellenan */}
            <div style={{ display: "none" }} aria-hidden="true">
              <input type="text" name="honeypot" value={formData.honeypot} onChange={handleChange} tabIndex="-1" autoComplete="off" />
            </div>

            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-bold">Nombre completo</label>
              <input type="text" id="name" name="name" maxLength={100} autoComplete="name" value={formData.name} onChange={handleChange} required className="field" placeholder="Tu nombre completo" />
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-bold">Correo electrónico</label>
              <input type="email" id="email" name="email" maxLength={200} autoComplete="email" value={formData.email} onChange={handleChange} required className="field" placeholder="tu@email.com" />
            </div>

            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-bold">Mensaje</label>
              <textarea id="message" name="message" maxLength={5000} rows="5" value={formData.message} onChange={handleChange} required className="field" placeholder="Contanos en qué podemos ayudarte..." />
            </div>

            <button type="submit" disabled={isSubmitting} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60">
              {isSubmitting ? "Enviando..." : "Enviar mensaje"}
            </button>
          </form>
        </Reveal>

        <Reveal delay={150} className="flex flex-col gap-6">
          <ul className="card divide-y divide-line px-6">
            {info.map((item) => (
              <li key={item.title} className="flex gap-4 py-5">
                <item.icon className="mt-1 shrink-0 text-brand" size={20} aria-hidden="true" />
                <div className="min-w-0">
                  <h2 className="text-sm font-bold">{item.title}</h2>
                  <p className="text-lg">{item.value}</p>
                  <p className="text-sm text-muted">{item.note}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="card min-h-48 flex-1 overflow-hidden">
            <iframe
              title="Ubicación de DICOR en el mapa"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d218437.61921264435!2d-64.32704195301514!3d-31.190578823860033!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x943299cd67963db3%3A0x702cfce966f03ff8!2sDICOR%20CARBONES%20Y%20REPUESTOS!5e0!3m2!1ses!2sar!4v1752176850955!5m2!1ses!2sar"
              className="h-full min-h-48 w-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </div>
    </div>
  )
}
