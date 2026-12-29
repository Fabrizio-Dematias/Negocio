import { useEffect } from "react"
import { Routes, Route, useLocation } from "react-router-dom"
import { ToastContainer } from "react-toastify"
import { Helmet, HelmetProvider } from "react-helmet-async"
import "react-toastify/dist/ReactToastify.css"
import Home from "./pages/Home"
import About from "./pages/About"
import Contact from "./pages/Contact"
import Product from "./pages/Product"
import Header from "./components/Header"
import Footer from "./components/Footer"
import WhatsAppButton from "./components/whatsappbuttom"

function ScrollToTop() {
    const { pathname } = useLocation()

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "instant" })
    }, [pathname])

    return null
}

function App() {
    const { pathname } = useLocation()

    return (
        <HelmetProvider>
            <div className="min-h-screen flex flex-col">
                <Helmet>
                    <script type="application/ld+json">{`
                        {
                          "@context": "https://schema.org",
                          "@type": "Organization",
                          "name": "DICOR Carbones",
                          "url": "https://www.dicorcarbones.com.ar",
                          "logo": "https://www.dicorcarbones.com.ar/img/Logo.png"
                        }
                    `}</script>
                </Helmet>

                <ScrollToTop />
                <Header />
                <main className="flex-grow">
                    <div key={pathname} className="fade-in">
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/productos" element={<Product />} />
                            <Route path="/nosotros" element={<About />} />
                            <Route path="/contacto" element={<Contact />} />
                        </Routes>
                    </div>
                </main>
                <Footer />
                <WhatsAppButton />
                <ToastContainer
                    position="top-right"
                    autoClose={3000}
                    hideProgressBar={false}
                    closeOnClick
                    pauseOnHover
                    draggable
                    theme="light"
                />
            </div>
        </HelmetProvider>
    )
}

export default App
