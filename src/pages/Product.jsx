import { useSearchParams } from "react-router-dom"
import { Search, X } from "lucide-react"
import ProductCard from "../components/ProductCard"
import { allProducts, categories } from "../data/catalog"

// "Teclas" debe encontrar "téclas" y viceversa
const normalize = (text) => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase()

export default function Products() {
    const [params, setParams] = useSearchParams()
    const searchTerm = params.get("q") ?? ""
    const category = categories.find((c) => c.id === Number(params.get("cat")))
    const term = normalize(searchTerm.trim())

    const results = allProducts.filter((product) => {
        if (term) {
            return normalize(`${product.name} ${product.code} ${product.categoryName}`).includes(term)
        }
        return !category || product.categoryId === category.id
    })

    const setSearch = (value) => setParams(value ? { q: value } : {}, { replace: true })
    const selectCategory = (id) => setParams(id ? { cat: id } : {})

    const title = term ? `Resultados para "${searchTerm.trim()}"` : (category?.name ?? "Todos los productos")
    const options = [{ id: "", name: "Todos" }, ...categories]
    const selectedId = term ? null : (category?.id ?? "")

    return (
        <div className="wrap pb-20 pt-12 sm:pt-16">
            <p className="eyebrow mb-4">Catálogo</p>
            <h1 className="page-title mb-8">Productos</h1>

            <div className="relative mb-8" role="search">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={20} aria-hidden="true" />
                <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Buscar por nombre, código o categoría"
                    aria-label="Buscar productos"
                    className="field pl-12 pr-12"
                />
                {searchTerm && (
                    <button
                        type="button"
                        onClick={() => setSearch("")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1.5 text-muted hover:text-ink"
                        aria-label="Borrar búsqueda"
                    >
                        <X size={18} />
                    </button>
                )}
            </div>

            <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
                <div className="lg:hidden">
                    <label htmlFor="category" className="mb-2 block text-sm font-bold">Categoría</label>
                    <select
                        id="category"
                        value={selectedId ?? ""}
                        onChange={(e) => selectCategory(e.target.value)}
                        className="field"
                    >
                        {options.map((option) => (
                            <option key={option.id} value={option.id}>{option.name}</option>
                        ))}
                    </select>
                </div>

                <aside className="card hidden w-64 shrink-0 p-3 lg:block">
                    <h2 className="px-3 pb-2 pt-1 text-sm font-bold">Categorías</h2>
                    <ul>
                        {options.map((option) => (
                            <li key={option.id}>
                                <button
                                    type="button"
                                    onClick={() => selectCategory(option.id)}
                                    aria-pressed={selectedId === option.id}
                                    className={`w-full rounded-md px-3 py-2.5 text-left text-sm font-semibold transition-colors ${
                                        selectedId === option.id ? "bg-brand text-white" : "text-muted hover:bg-mint hover:text-ink"
                                    }`}
                                >
                                    {option.name}
                                </button>
                            </li>
                        ))}
                    </ul>
                </aside>

                <section className="min-w-0 flex-1">
                    <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
                        <h2 className="text-xl font-bold">{title}</h2>
                        <p className="text-sm text-muted" aria-live="polite">
                            {results.length} producto{results.length !== 1 ? "s" : ""}
                        </p>
                    </div>

                    {results.length > 0 ? (
                        <div key={selectedId ?? "busqueda"} className="fade-in grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                            {results.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    name={product.name}
                                    code={product.code}
                                    imageUrl={product.imageUrl}
                                    category={product.categoryName}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="card p-10 text-center">
                            <h3 className="mb-2 text-lg font-bold">No encontramos productos</h3>
                            <p className="text-muted">Probá con otro nombre o código, o escribinos por WhatsApp.</p>
                        </div>
                    )}
                </section>
            </div>
        </div>
    )
}
