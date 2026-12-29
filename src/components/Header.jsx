import { useState } from "react"
import { Link, NavLink } from "react-router-dom"
import { Phone, Mail } from "lucide-react"
import { EMAIL, NAV_ITEMS, PHONE, PHONE_LINK } from "../data/contact"

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="border-b border-line bg-gradient-to-r from-mint-deep via-mint to-mint-deep shadow-md relative">
      <div className="wrap">
        <div className="flex justify-between items-center py-3">
          <Link to="/" className="flex items-center">
            <img src="/img/Logo.png" alt="DICOR Carbones y Repuestos" className="h-24 w-auto" />
          </Link>
          <div className="hidden md:flex flex-col items-end">
            <div className="flex items-center space-x-6 mb-3">
              <a href={PHONE_LINK} className="text-sm text-muted hover:text-brand transition-colors flex items-center">
                <Phone size={16} className="mr-2" />
                {PHONE}
              </a>
              <a href={`mailto:${EMAIL}`} className="text-sm text-muted hover:text-brand transition-colors flex items-center">
                <Mail size={16} className="mr-2" />
                {EMAIL}
              </a>
            </div>
            <nav className="hidden md:block">
              <ul className="flex space-x-6">
                {NAV_ITEMS.map((item) => (
                  <li key={item.name}>
                    <NavLink
                      to={item.path}
                      end={item.path === "/"}
                      className={({ isActive }) =>
                        `px-4 py-2 rounded-md transition-colors text-lg font-semibold ${
                          isActive
                            ? "bg-brand text-white"
                            : "text-ink hover:bg-brand hover:text-white"
                        }`
                      }
                    >
                      {item.name}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <button
            className="md:hidden text-ink p-2 rounded-lg hover:bg-mint-deep transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
          >
            <div className="relative w-6 h-6">
              <span className={`absolute block w-6 h-0.5 bg-ink transform transition-all duration-300 ease-in-out ${isOpen ? "rotate-45 translate-y-2.5" : "translate-y-0"}`}></span>
              <span className={`absolute block w-6 h-0.5 bg-ink transform transition-all duration-300 ease-in-out translate-y-2 ${isOpen ? "opacity-0" : "opacity-100"}`}></span>
              <span className={`absolute block w-6 h-0.5 bg-ink transform transition-all duration-300 ease-in-out translate-y-4 ${isOpen ? "-rotate-45 -translate-y-2.5" : "translate-y-0"}`}></span>
            </div>
          </button>
        </div>
      </div>

      {/* Animated Mobile Menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
        <nav className="border-t border-line bg-mint">
          <ul className="py-4 space-y-2">
            {NAV_ITEMS.map((item, index) => (
              <li
                key={item.name}
                className={`transform transition-all duration-500 ease-out ${isOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <NavLink
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `block mx-4 py-3 px-4 text-center rounded-lg transition-all duration-300 font-medium ${
                      isActive
                        ? "bg-brand text-white shadow-md"
                        : "text-ink hover:bg-brand hover:text-white hover:scale-105 hover:shadow-md"
                    }`
                  }
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Contact Info in Mobile Menu */}
          <div className="px-4 pb-4 border-t border-line pt-4">
            <div className="flex flex-col space-y-2 text-center">
              <a href={PHONE_LINK} className="text-sm text-muted hover:text-brand transition-colors flex items-center justify-center">
                <Phone size={16} className="mr-2" />
                {PHONE}
              </a>
              <a href={`mailto:${EMAIL}`} className="text-sm text-muted hover:text-brand transition-colors flex items-center justify-center">
                <Mail size={16} className="mr-2" />
                {EMAIL}
              </a>
            </div>
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Header