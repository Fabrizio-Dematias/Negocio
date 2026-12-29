import { useState } from "react"
import { whatsappUrl } from "../data/contact"

const ProductCard = ({ name, code, imageUrl, category }) => {
    const [imageFailed, setImageFailed] = useState(false)
    const message = `Hola! Me interesa solicitar cotización para productos de la categoría: ${category}. Producto específico: ${name} (Código: ${code})`

    return (
        <article className="card group flex flex-col p-4 transition duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-lg motion-reduce:transform-none">
            <div className="flex aspect-[4/3] items-center justify-center overflow-hidden p-2">
                {imageFailed ? (
                    <span className="text-sm text-muted">Imagen no disponible</span>
                ) : (
                    <img
                        src={imageUrl}
                        alt={name}
                        loading="lazy"
                        onError={() => setImageFailed(true)}
                        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105 motion-reduce:transform-none"
                    />
                )}
            </div>
            <div className="mt-3 flex flex-1 flex-col gap-1 border-t border-line pt-3">
                <h3 className="font-bold leading-snug">{name}</h3>
                <p className="text-sm text-muted">Código: {code}</p>
            </div>
            <a
                href={whatsappUrl(message)}
                target="_blank"
                rel="noreferrer"
                className="mt-4 rounded-md border border-brand py-2.5 text-center text-sm font-bold text-brand transition-colors hover:bg-brand hover:text-white"
            >
                Solicitar cotización
            </a>
        </article>
    )
}

export default ProductCard
