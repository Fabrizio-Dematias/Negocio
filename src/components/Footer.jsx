import { Link } from "react-router-dom"
import Logo from "./Logo"
import { EMAIL, HOURS, NAV_ITEMS, PHONE, PHONE_LINK } from "../data/contact"

function Footer() {
    return (
        <footer className="border-t border-line bg-mint-deep">
            <div className="wrap flex flex-col items-center gap-5 py-7 text-center lg:flex-row lg:justify-between lg:text-left">
                <Link to="/">
                    <Logo />
                </Link>

                <nav aria-label="Pie de página">
                    <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold">
                        {NAV_ITEMS.map((item) => (
                            <li key={item.path}>
                                <Link to={item.path} className="hover:text-brand">{item.name}</Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <address className="text-sm not-italic leading-6 text-muted lg:text-right">
                    <a href={PHONE_LINK} className="hover:text-brand">{PHONE}</a>
                    {" · "}
                    <a href={`mailto:${EMAIL}`} className="hover:text-brand">{EMAIL}</a>
                    <br />
                    Córdoba Capital · {HOURS}
                </address>
            </div>
            <p className="border-t border-line px-5 py-3 text-center text-xs text-muted">
                © {new Date().getFullYear()} DICOR. Todos los derechos reservados.
            </p>
        </footer>
    )
}

export default Footer
