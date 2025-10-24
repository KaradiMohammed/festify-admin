
import type { CreateArtistRequest } from "@/types/artist";
import { useState } from "react";


type ArtistForm = {
    name: string;
    genres: string;
    country: string;
    listeners: number | "" ;
    status: "Activo" | "Borrador";
    biography: string;
   
};


export default function artistaNuevo() {
     const[form, setForm] = useState<ArtistForm>({
        name: "",
        genres: "",
        country: "Es",
        listeners: 0,
        status: "Activo",
        biography: "",
        
     });
  return (
   
        
    <>
        <main className="max-w-4xl mx-auto px-4 py-8">
        <a href="./admin-artistas.html" className="text-sm px-3 py-2 rounded-lg border">Volver</a>
        <div className="max-w-5xl mx-auto h-16 px-4 flex items-center justify-center"><h1 className="font-semibold">Nuevo artista</h1></div>
        <form className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            
            <div className="sm:col-span-2">
                <label className="block text-neutral-700 mb-1">Nombre</label>
                <input type="text" className="w-full px-3 py-2 rounded-lg border" placeholder="Nombre del artista"/>
            </div>

            
            <div>
                <label className="block text-neutral-700 mb-1">Géneros (coma)</label>
                <input type="text" className="w-full px-3 py-2 rounded-lg border" placeholder="Indie, Electrónica"/>
            </div>

            
            <div>
                <label className="block text-neutral-700 mb-1">País</label>
                <select className="w-full px-3 py-2 rounded-lg border">
                <option selected>ES</option>
                <option>FR</option>
                <option>PT</option>
                <option>UK</option>
                </select>
            </div>

            
            <div>
                <label className="block text-neutral-700 mb-1">Oyentes mensuales</label>
                <input type="number" className="w-full px-3 py-2 rounded-lg border" placeholder="1200000"/>
            </div>

            
            <div>
                <label className="block text-neutral-700 mb-1">Estado</label>
                <select className="w-full px-3 py-2 rounded-lg border">
                <option selected>Activo</option>
                <option>Borrador</option>
                </select>
            </div>

            
            <div className="sm:col-span-2">
                <label className="block text-neutral-700 mb-1">Biografía</label>
                <textarea rows={5} className="w-full px-3 py-2 rounded-lg border" placeholder="Resumen del artista, estilo, trayectoria…"></textarea>
            </div>

            
            <div className="sm:col-span-2">
                <label className="block text-neutral-700 mb-1">Imagen</label>
                <input type="file" className="w-full px-3 py-2 rounded-lg border"/>
                <p className="mt-1 text-xs text-neutral-500">PNG o JPG · máx. 2MB</p>
            </div>

            
            <div className="sm:col-span-2 flex items-center gap-3 mt-2">
                <button className="px-4 py-2 rounded-lg bg-neutral-900 text-white">Guardar artista</button>
                <button type="reset" className="px-4 py-2 rounded-lg border">Limpiar</button>
                <button type="button" className="ml-auto px-4 py-2 rounded-lg border text-red-700">Eliminar</button>
            </div>
            </form>
        </main>
    </>
  );
}