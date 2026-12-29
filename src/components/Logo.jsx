// El PNG trae márgenes transparentes arriba y abajo: object-cover los recorta
const Logo = ({ className = "h-10 w-[154px]" }) => (
    <img src="/img/Logo.png" alt="DICOR Carbones y Repuestos" className={`object-cover ${className}`} />
)

export default Logo
