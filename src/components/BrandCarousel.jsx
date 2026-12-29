// Carrusel continuo hecho solo con CSS (ver .marquee en styles/index.css).
// La lista va duplicada para que el ciclo no tenga cortes; la copia se oculta a lectores de pantalla.
const BrandList = ({ brands, hidden = false }) => (
    <ul className="marquee-list" aria-hidden={hidden || undefined}>
        {brands.map((brand) => (
            <li key={brand.name} className="card mr-4 flex h-24 w-40 shrink-0 items-center justify-center p-5">
                <img src={brand.logo} alt={hidden ? "" : brand.name} className="max-h-full max-w-full object-contain" />
            </li>
        ))}
    </ul>
)

const BrandCarousel = ({ brands }) => (
    <div className="marquee">
        <div className="marquee-track">
            <BrandList brands={brands} />
            <BrandList brands={brands} hidden />
        </div>
    </div>
)

export default BrandCarousel
