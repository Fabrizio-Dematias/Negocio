import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { ArrowRight, Search } from "lucide-react"
import { allProducts, categories, products } from "../data/catalog"
import { whatsappUrl } from "../data/contact"

const brands = [
    { name: "Bosch", logo: "https://res.cloudinary.com/dsruuadi2/image/upload/v1752093645/logobosch_i9mcxg.jpg" },
    { name: "DeWalt", logo: "https://res.cloudinary.com/dsruuadi2/image/upload/v1752093704/logodewalt_aenntj.jpg" },
    { name: "Makita", logo: "https://res.cloudinary.com/dsruuadi2/image/upload/v1752155249/logomakita_i3r5pu.png" },
    { name: "Milwaukee", logo: "https://res.cloudinary.com/dsruuadi2/image/upload/v1752155249/logomilwaukee_vef8dr.jpg" },
    { name: "Black & Decker", logo: "https://res.cloudinary.com/dsruuadi2/image/upload/v1752155202/logobyd_zsmyxz.png" },
    { name: "Argentec", logo: "https://res.cloudinary.com/dsruuadi2/image/upload/v1752155199/logoargentec_d54ccp.png" },
    { name: "Dowen Pagio", logo: "https://res.cloudinary.com/dsruuadi2/image/upload/v1752155247/logodowenpagio_bhahj4.webp" },
    { name: "Dremel", logo: "https://res.cloudinary.com/dsruuadi2/image/upload/v1752155248/logodremel_ppummu.png" },
    { name: "Gamma", logo: "https://res.cloudinary.com/dsruuadi2/image/upload/v1752155249/logogamma_tljlgw.png" },
    { name: "Gladiator", logo: "https://res.cloudinary.com/dsruuadi2/image/upload/v1752155248/logogladiador_sckbte.jpg" },
    { name: "Hitachi", logo: "https://res.cloudinary.com/dsruuadi2/image/upload/v1752155249/logohitachi_lucwjk.gif" },
    { name: "Skil", logo: "https://res.cloudinary.com/dsruuadi2/image/upload/v1752155282/logoskil_mpceh4.png" },
]

const features = [
    { title: "Stock permanente", text: "Los repuestos más pedidos, disponibles para entrega inmediata." },
    { title: "Envíos a todo el país", text: "Despachamos desde Córdoba Capital." },
    { title: "Asesoramiento técnico", text: "Te ayudamos a encontrar la pieza exacta para tu máquina." },
]

const topCategories = [...categories]
    .sort((a, b) => products[b.id].length - products[a.id].length)
    .slice(0, 8)

const Home = () => {
    const [term, setTerm] = useState("")
    const navigate = useNavigate()

    const handleSearch = (e) => {
        e.preventDefault()
        const q = term.trim()
        navigate(q ? `/productos?q=${encodeURIComponent(q)}` : "/productos")
    }

    return (
        <>
            <section className="wrap flex flex-wrap items-end gap-x-12 gap-y-8 pb-14 pt-14 sm:pt-24">
                <div className="flex-[999_1_32rem]">
                    <p className="eyebrow mb-5">Córdoba · desde 2014</p>
                    <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
                        El repuesto exacto para tu herramienta.
                    </h1>
                </div>
                <div className="flex-[1_1_18rem]">
                    <p className="mb-6 text-lg leading-relaxed text-muted">
                        Carbones, interruptores, capacitores y más, para las principales marcas. Con envíos a todo el país.
                    </p>
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                        <Link to="/productos" className="btn-primary">Ver catálogo</Link>
                        <a
                            href={whatsappUrl("Hola! Me interesa conocer sobre los repuestos que trabajan.")}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 py-3 font-bold hover:text-brand"
                        >
                            Consultar por WhatsApp <ArrowRight size={18} />
                        </a>
                    </div>
                </div>
            </section>

            <form onSubmit={handleSearch} className="wrap" role="search">
                <label htmlFor="home-search" className="mb-2 block text-sm font-bold">
                    Buscá por nombre, código o categoría
                </label>
                <div className="flex gap-3">
                    <input
                        id="home-search"
                        type="search"
                        value={term}
                        onChange={(e) => setTerm(e.target.value)}
                        placeholder="Ej: carbones Makita, CB-008, capacitor"
                        className="field min-w-0"
                    />
                    <button type="submit" className="btn-primary" aria-label="Buscar">
                        <Search size={20} />
                    </button>
                </div>
            </form>

            <section className="wrap flex flex-wrap gap-x-12 gap-y-8 py-16 sm:py-24">
                <div className="flex-[1_1_14rem]">
                    <h2 className="section-title mb-3">Categorías</h2>
                    <p className="mb-3 leading-relaxed text-muted">
                        {allProducts.length} productos en {categories.length} categorías.
                    </p>
                    <Link to="/productos" className="font-bold text-brand hover:text-brand-dark">
                        Ver todas →
                    </Link>
                </div>
                <ul className="card flex-[999_1_32rem] divide-y divide-line px-5 sm:px-6">
                    {topCategories.map((category) => (
                        <li key={category.id}>
                            <Link
                                to={`/productos?cat=${category.id}`}
                                className="flex items-center justify-between gap-4 py-4 font-semibold hover:text-brand"
                            >
                                <span>{category.name}</span>
                                <span className="whitespace-nowrap text-sm font-medium text-muted">
                                    {products[category.id].length} productos →
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="border-y border-line bg-white">
                <div className="wrap grid gap-10 py-14 md:grid-cols-3">
                    {features.map((feature) => (
                        <div key={feature.title} className="border-t-2 border-brand pt-4">
                            <h2 className="mb-2 text-lg font-bold">{feature.title}</h2>
                            <p className="leading-relaxed text-muted">{feature.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="wrap py-16">
                <h2 className="section-title mb-6">Marcas con las que trabajamos</h2>
                <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
                    {brands.map((brand) => (
                        <li key={brand.name} className="flex h-24 items-center justify-center bg-white p-5">
                            <img
                                src={brand.logo}
                                alt={brand.name}
                                loading="lazy"
                                className="max-h-full max-w-full object-contain"
                            />
                        </li>
                    ))}
                </ul>
            </section>
        </>
    )
}

export default Home
