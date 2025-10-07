export default function Artist() {

        
    return (
        <>
            <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
                <div className="max-w-7xl mx-auto h-16 px-4 flex items-center justify-between">
                    <a href="./index.html" className="font-semibold">Festify Dashboard</a>
                    <nav className="hidden md:flex items-center gap-4 text-sm">
                        <a className="underline" href="./admin-artistas.html">Artistas</a>
                        <a href="./admin-festivales.html">Festivales</a>
                        <a href="#">Escenarios</a>
                        <a href="#">Entradas</a>
                        <a href="#">Noticias</a>
                        <a href="#">Usuarios</a>
                    </nav>
                </div>
            </header>
            <main className="max-w-7xl mx-auto px-4 py-8">
                <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                    <div>
                        <h1 className="text-2xl font-extrabold">Artistas</h1>
                        <p className="text-sm text-neutral-600">Gestiona artistas: crear, editar, eliminar.</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <input placeholder="Buscar por nombre o género" className="px-3 py-2 rounded-lg border w-64" />
                        <a href="./admin-artista-nuevo.html" className="px-3 py-2 rounded-lg bg-neutral-900 text-white text-sm">Nuevo artista</a>
                    </div>
                </div>

                <div className="mt-6 overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="text-left border-b">
                                <th className="py-2">Artista</th>
                                <th>Géneros</th>
                                <th>Oyentes</th>
                                <th>País</th>
                                <th>Festivales</th>
                                <th>Estado</th>
                                <th className="text-right">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b hover:bg-neutral-50">
                                <td className="py-2">
                                    <div className="flex items-center gap-3">
                                        <img className="w-10 h-10 rounded-md object-cover" src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=120&auto=format&fit=crop" />
                                        <div>
                                            <p className="font-medium">Nombre del Artista</p>
                                            <p className="text-xs text-neutral-500">ID: art_001</p>
                                        </div>
                                    </div>
                                </td>
                                <td>Indie, Electrónica</td>
                                <td>1.2M</td>
                                <td>🇪🇸</td>
                                <td>12</td>
                                <td><span className="px-2 py-1 rounded bg-green-100 text-green-800 text-xs">Activo</span></td>
                                <td className="text-right">

                                    <a href="./admin-artista-editar.html" className="px-2 py-1 rounded border">Editar</a>
                                    <button className="px-2 py-1 rounded border text-red-700">Eliminar</button>
                                </td>
                            </tr>
                            <tr className="border-b hover:bg-neutral-50">
                                <td className="py-2"><div className="flex items-center gap-3"><img className="w-10 h-10 rounded-md object-cover" src="https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=120&auto=format&fit=crop" /><div><p className="font-medium">Artista 2</p><p className="text-xs text-neutral-500">ID: art_002</p></div></div></td>
                                <td>Electrónica</td><td>820k</td><td>🇫🇷</td><td>7</td>
                                <td><span className="px-2 py-1 rounded bg-yellow-100 text-yellow-800 text-xs">Borrador</span></td>
                                <td className="text-right">
                                    <a href="./admin-artista-editar.html" className="px-2 py-1 rounded border">Editar</a>
                                    <button className="px-2 py-1 rounded border text-red-700">Eliminar</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </main>
        </>
    );
}