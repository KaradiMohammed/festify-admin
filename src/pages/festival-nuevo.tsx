export default function festivalNuevo() {
  return (
    <>
        
    <main className="flex-1 max-w-5xl mx-auto px-4 py-8 w-full">
        
        <div className="flex items-center justify-between mb-6">
        <a href="./admin-festivales.html" className="text-sm px-3 py-2 rounded-lg border">Volver</a>
        <h1 className="font-semibold text-xl">Nuevo festival</h1>
        <span></span>
        </div>

        
        <form className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
        
        <div className="sm:col-span-2">
            <label className="block text-neutral-700 mb-1">Nombre</label>
            <input placeholder="Nombre del festival" className="w-full px-3 py-2 rounded-lg border"/>
        </div>

        
        <div>
            <label className="block text-neutral-700 mb-1">Ciudad</label>
            <input placeholder="Ciudad" className="w-full px-3 py-2 rounded-lg border"/>
        </div>

        
        <div>
            <label className="block text-neutral-700 mb-1">Fecha inicio</label>
            <input type="date" className="w-full px-3 py-2 rounded-lg border"/>
        </div>
        <div>
            <label className="block text-neutral-700 mb-1">Fecha fin</label>
            <input type="date" className="w-full px-3 py-2 rounded-lg border"/>
        </div>

        
        <div>
            <label className="block text-neutral-700 mb-1">Precio desde (€)</label>
            <input placeholder="Precio desde (€)" className="w-full px-3 py-2 rounded-lg border"/>
        </div>

        
        <div>
            <label className="block text-neutral-700 mb-1">Estado</label>
            <select className="w-full px-3 py-2 rounded-lg border">
            <option>Borrador</option>
            <option>Publicado</option>
            </select>
        </div>

        
        <div className="sm:col-span-2">
            <label className="block text-neutral-700 mb-1">Descripción</label>
            <textarea rows={4} className="w-full px-3 py-2 rounded-lg border" placeholder="Detalles del festival, ubicación, experiencia…"></textarea>
        </div>


        
        <div className="sm:col-span-2 flex items-center gap-3 mt-2">
            <button className="px-4 py-2 rounded-lg bg-neutral-900 text-white">Guardar</button>
            <button type="reset" className="px-4 py-2 rounded-lg border">Limpiar</button>
        </div>
        </form>
    </main>
        </>
  );
}



