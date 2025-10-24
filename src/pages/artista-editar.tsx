export default function artistaEditar() {
  return (
    <>
            <main className="max-w-4xl mx-auto px-4 py-8">
        <a href="./admin-artistas.html" className="text-sm px-3 py-2 rounded-lg border">Volver</a>
            <div className="max-w-5xl mx-auto h-16 px-4 flex items-center justify-center"><h1 className="font-semibold">Editar artista</h1></div>
        <form className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
            <label className="block text-neutral-600 mb-1">Nombre</label>
            <input className="w-full px-3 py-2 rounded-lg border" />
            </div>
            <div>
            <label className="block text-neutral-600 mb-1">Géneros (coma)</label>
            <input className="w-full px-3 py-2 rounded-lg border" placeholder="Indie, Electrónica" />
            </div>
            <div>
            <label className="block text-neutral-600 mb-1">País</label>
            <select className="w-full px-3 py-2 rounded-lg border"><option>ES</option><option>FR</option><option>PT</option><option>UK</option></select>
            </div>
            <div>
            <label className="block text-neutral-600 mb-1">Oyentes mensuales</label>
            <input type="number" className="w-full px-3 py-2 rounded-lg border" />
            </div>
            <div>
            <label className="block text-neutral-600 mb-1">Estado</label>
            <select className="w-full px-3 py-2 rounded-lg border"><option>Activo</option><option>Borrador</option></select>
            </div>
            <div className="sm:col-span-2">
            <label className="block text-neutral-600 mb-1">Biografía</label>
            <textarea rows={4} className="w-full px-3 py-2 rounded-lg border"></textarea>
            </div>
            <div className="sm:col-span-2">
            <label className="block text-neutral-600 mb-1">Imagen</label>
            <input type="file" className="w-full px-3 py-2 rounded-lg border"/>
            </div>
            <div className="sm:col-span-2 flex items-center gap-3 mt-2">
            <button className="px-4 py-2 rounded-lg bg-neutral-900 text-white">Guardar</button>
            </div>
        </form>
        </main>
    </>
  );
}