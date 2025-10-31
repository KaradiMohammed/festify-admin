
import type { Artist } from "@/types/artist";

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Artist() {
    const [artists, setArtists] = useState<Artist[]>([]);


    useEffect(() => {
        console.log("cargando artistas....");
        const headers = new Headers();
        headers.append("Content-Type", "application/json");

        fetch("http://localhost:8080/artists", {
            method: "GET",

        })
            .then((response) => response.json())
            .then((res) => {
                setArtists(res);
            }).catch((error) => {
                console.log(error)

            });

    }, []);

    async function handleDelete(id: number): Promise<void> {
        try {
            const response = await fetch(`http://localhost:8080/artists/${id}`, {
                method: 'DELETE',
            });
            if (response.ok) {
                setArtists((prev: Artist[]) => prev.filter((artist: Artist) => artist.id !== id));
                console.log(`Artista con ID ${id} eliminado`);
            } else {
                console.error("Error al eliminar el artista");
            }
        } catch (error) {
            console.error("Error en la peticion:", error);
        }
    }

    return (
        <>



            <main className="max-w-7xl mx-auto px-4 py-8">
                <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                    <div>
                        <h1 className="text-2xl font-extrabold">Artistas</h1>
                        <p className="text-sm text-neutral-600">Gestiona artistas: crear, editar, eliminar.</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <input placeholder="Buscar por nombre o género" className="px-3 py-2 rounded-lg border w-64" />
                        <Link to="/newArtists">
                          
                        <a href="./admin-artista-nuevo.html" className="px-3 py-2 rounded-lg bg-neutral-900 text-white text-sm">Nuevo artista</a>
                        </Link>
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

                            {artists.map((artist: Artist) => (

                                <tr key={artist.id} className="border-b hover:bg-neutral-50">
                                    <td className="py-2">
                                        <div className="flex items-center gap-3">
                                            <img className="w-10 h-10 rounded-md object-cover" src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=120&auto=format&fit=crop" />
                                            <div>
                                                <p className="font-medium" >{artist.name}</p>
                                                <p className="text-xs text-neutral-500">{artist.id}</p>
                                            </div>
                                        </div>

                                    </td>
                                    
                                    <td>
                                    {artist.genres.map((genre, index) => (
                                        <span
                                        key={index}
                                        className="bg-blue-100 text-blue-800 text-sm font-medium me-2 px-2.5 py-0.5 rounded-sm dark:bg-blue-900 dark:text-blue-300"
                                        >
                                        {genre}
                                        </span>
                                    ))}
                                    </td>

                                    <td>{artist.listeners}</td>
                                    <td>{artist.country}</td>
                                    <td>{artist.totalFestivals}12</td>
                                    <td><span className="px-2 py-1 rounded bg-green-100 text-green-800 text-xs">{artist.status}</span></td>
                                    <td className="text-right">

                                        <a href="./admin-artista-editar.html" className="px-2 py-1 rounded border">Editar</a>
                                     <td className = "text-right">
                                        <button 
                                         className = "px-2 py-1 rounded border text-red-700"
                                         onClick={() => handleDelete(artist.id)}
                                         >
                                            Eliminar
                                         </button>
                                        </td> 
                                    </td>

                                </tr>
                            ))};

                        </tbody>

                    </table>
                </div>
            </main>
        </>
    )

}