import { Award, CheckCircle, Headphones, TrendingUp, Truck, Users } from "lucide-react"
import Reveal from "../components/Reveal"

const story = [
    {
        title: "Nuestra Historia",
        text: "Fundada en 2014, DICOR ha crecido de ser una pequeña tienda local a un proveedor líder de repuestos para herramientas eléctricas en toda la región.",
    },
    {
        title: "Nuestra Misión",
        text: "Nos esforzamos por mantener las herramientas de nuestros clientes funcionando como nuevas, ofreciendo repuestos de calidad y un servicio excepcional.",
    },
]

const offers = [
    { title: "Calidad superior", text: "Solo los mejores repuestos del mercado con garantía de calidad." },
    { title: "Atención personalizada", text: "Nuestro equipo está siempre listo para ayudar y asesorar." },
    { title: "Sin compra mínima", text: "Comprá la cantidad que necesites, sin restricciones." },
    { title: "Descuentos especiales", text: "Descuentos y bonificaciones especiales sobre precios de lista." },
    { title: "Innovación constante", text: "Constantemente ampliamos nuestra gama de productos." },
]

const reasons = [
    { icon: CheckCircle, text: "Amplia selección de repuestos para todas las marcas principales" },
    { icon: Truck, text: "Envío rápido y seguro a todo el país" },
    { icon: Headphones, text: "Asesoramiento técnico especializado" },
    { icon: Award, text: "Garantía en todos nuestros productos" },
    { icon: TrendingUp, text: "Precios competitivos y ofertas especiales" },
    { icon: Users, text: "Atención personalizada para clientes frecuentes" },
]

const About = () => (
    <>
        <section className="wrap pb-14 pt-14 sm:pt-20">
            <p className="eyebrow mb-4">Nuestra Empresa</p>
            <h1 className="page-title max-w-3xl">Que tu equipo siga en marcha.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
                Nos dedicamos a proporcionar repuestos de alta calidad para herramientas eléctricas, manteniendo tu equipo
                en óptimas condiciones y tu negocio en marcha.
            </p>
        </section>

        <section className="wrap grid gap-6 pb-16 md:grid-cols-2">
            {story.map((item, index) => (
                <Reveal key={item.title} delay={index * 120} className="card border-t-2 border-t-brand p-6 sm:p-8">
                    <h2 className="mb-3 text-xl font-bold">{item.title}</h2>
                    <p className="leading-relaxed text-muted">{item.text}</p>
                </Reveal>
            ))}
        </section>

        <section className="border-y border-line bg-white">
            <Reveal className="wrap flex flex-wrap gap-x-12 gap-y-8 py-16">
                <h2 className="section-title flex-[1_1_14rem]">Lo que ofrecemos</h2>
                <dl className="flex-[999_1_32rem] divide-y divide-line border-y border-line">
                    {offers.map((offer) => (
                        <div key={offer.title} className="grid gap-1 py-4 sm:grid-cols-[14rem_1fr] sm:gap-6">
                            <dt className="font-bold">{offer.title}</dt>
                            <dd className="text-muted">{offer.text}</dd>
                        </div>
                    ))}
                </dl>
            </Reveal>
        </section>

        <section className="wrap py-16">
            <h2 className="section-title mb-8">¿Por qué elegirnos?</h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {reasons.map((reason, index) => (
                    <li key={reason.text} className="flex">
                        <Reveal delay={(index % 3) * 100} className="flex w-full">
                            <div className="card flex w-full items-start gap-3 p-5 transition hover:-translate-y-1 hover:border-brand hover:shadow-md motion-reduce:transform-none">
                                <reason.icon className="mt-0.5 shrink-0 text-brand" size={20} aria-hidden="true" />
                                <span className="leading-relaxed text-muted">{reason.text}</span>
                            </div>
                        </Reveal>
                    </li>
                ))}
            </ul>
        </section>
    </>
)

export default About
