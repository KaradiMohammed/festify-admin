import { Link } from "react-router-dom";

export default function Header() {
    return <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
        <div className="max-w-7xl mx-auto h-16 px-4 flex items-center justify-between">
            <a href="./organizador-dashboard.html" className="font-semibold">Festify DashBoard</a>
            <nav className="hidden md:flex items-center gap-4 text-sm">
                <Link to="/artists">Artistas</Link>

                <a href="./admin-festivales.html">Festivales</a>
                <a href="#">Escenarios</a>
                <a href="#">Entradas</a>
                <a href="#">Noticias</a>
                <a href="#">Usuarios</a>
            </nav>
        </div>
    </header>
}