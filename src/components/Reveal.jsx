import { useEffect, useRef, useState } from "react"

// Aparición suave cuando el bloque entra en pantalla (una sola vez)
const Reveal = ({ children, delay = 0, className = "" }) => {
    const ref = useRef(null)
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true)
                    observer.disconnect()
                }
            },
            { rootMargin: "0px 0px -40px 0px" },
        )
        observer.observe(ref.current)
        return () => observer.disconnect()
    }, [])

    return (
        <div
            ref={ref}
            style={{ transitionDelay: `${delay}ms` }}
            className={`transition duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
                visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            } ${className}`}
        >
            {children}
        </div>
    )
}

export default Reveal
