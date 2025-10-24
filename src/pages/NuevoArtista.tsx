import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
 
type ArtistForm = {
    name: string;
    genres: string;
    country: string;
    listeners: number | "";
    bio: string;
    status: "Activo" | "Borrador";
};
 
export default function NewArtist() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
 
    const [form, setForm] = useState<ArtistForm>({
        name: "",
        genres: "",
        country: "ES",
        listeners: "",
        status: "Activo",
        bio: "",
    });

    const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm(prev => ({ ...prev, name: e.target.value }));
    };

    const handleGenresChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm(prev => ({ ...prev, genres: e.target.value }));
    };

    const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setForm(prev => ({ ...prev, country: e.target.value }));
    };

    const handleListenersChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setForm(prev => ({ ...prev, listeners: value === "" ? "" : Number(value) }));
    };

    const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setForm(prev => ({ ...prev, status: e.target.value as "Activo" | "Borrador" }));
    };

    const handleBioChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setForm(prev => ({ ...prev, bio: e.target.value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
    //const handlesubmit : () => void = () void => {
    //const request : CreateArtistRequest = {  
    // name  : form.name,
    // biography : form.biography,
    // genres : form.genre.split(separtaor: ",")
    // country : form.country,
    // listerners : form.Listeners,
    // status : form.status,
    // };

        try {
            const genresArray = form.genres
                .split(",")
                .map(g => g.trim())
                .filter(g => g !== "");

                

            const artistData = {
                name: form.name,
                genres: genresArray,
                country: form.country,
                listeners: form.listeners === "" ? 0 : form.listeners,
                bio: form.bio,
                status: form.status,
            };

            console.log("Enviando datos:", artistData);

            const response = await fetch("http://localhost:8080/artists", {
                method: "POST",
                headers: {
                    "Content-Type" : "application/json",
                },
                body : JSON.stringify(artistData),

            });
            
            if (!response.ok) {
                throw new Error('Error ${response.status}: ${response.statusText}');

            }
        
            const result = await response.json();
            console.log("Artista guardado:", result);

            alert("¡Artista guardado exitosamente!");
            navigate("/list-artists");

        } catch (error) {
            console.error("Error al guardar:", error);
            setError(error instanceof Error ? error.message : "Error al guardar el artista");
        } finally {
            setLoading(false);
        }
    };

    const handleReset = () => {
        setForm({
            name: "",
            genres: "",
            country: "ES",
            listeners: "",
            status: "Activo",
            bio: "",
        });
        setError(null);
    };

    return (
        <>
        <Header/>        
        <main className="max-w-4xl mx-auto px-4 py-8">
            <Link
                to="/list-artists"
                className="text-sm px-3 py-2 rounded-lg border"
            >
                Volver
            </Link>
 
            <div className="max-w-5xl mx-auto h-16 px-4 flex items-center justify-center">
                <h1 className="font-semibold">Nuevo artista</h1>
            </div>

            {error && (
                <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                    {error}
                </div>
            )}
 
            <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm"
            >
                <div className="sm:col-span-2">
                    <label className="block text-neutral-700 mb-1" htmlFor="name">
                        Nombre <span className="text-red-600">*</span>
                    </label>
                    <input
                        id="name"
                        name="name"
                        type="text"
                        className="w-full px-3 py-2 rounded-lg border"
                        placeholder="Nombre del artista"
                        value={form.name}
                        onChange={handleNameChange}
                        required
                        disabled={loading}
                    />
                </div>
 
                <div>
                    <label className="block text-neutral-700 mb-1" htmlFor="genres">
                        Géneros (separados por coma)
                    </label>
                    <input
                        id="genres"
                        name="genres"
                        type="text"
                        className="w-full px-3 py-2 rounded-lg border"
                        placeholder="Indie, Electrónica"
                        value={form.genres}
                        onChange={handleGenresChange}
                        disabled={loading}
                    />
                </div>
 
                <div>
                    <label className="block text-neutral-700 mb-1" htmlFor="country">
                        País
                    </label>
                    <select
                        id="country"
                        name="country"
                        className="w-full px-3 py-2 rounded-lg border"
                        value={form.country}
                        onChange={handleCountryChange}
                        disabled={loading}
                    >
                        <option value="ES">ES</option>
                        <option value="FR">FR</option>
                        <option value="PT">PT</option>
                        <option value="UK">UK</option>
                    </select>
                </div>
 
                <div>
                    <label className="block text-neutral-700 mb-1" htmlFor="listeners">
                        Oyentes mensuales
                    </label>
                    <input
                        id="listeners"
                        name="listeners"
                        type="text"
                        inputMode="numeric"
                        pattern="\d*"
                        className="w-full px-3 py-2 rounded-lg border"
                        placeholder="1200000"
                        value={form.listeners}
                        onChange={handleListenersChange}
                        disabled={loading}
                    />
                    <p className="text-neutral-500 mt-1">
                        Solo números. Déjalo vacío si no lo sabes.
                    </p>
                </div>
 
                <div>
                    <label className="block text-neutral-700 mb-1" htmlFor="status">
                        Estado
                    </label>
                    <select
                        id="status"
                        name="status"
                        className="w-full px-3 py-2 rounded-lg border"
                        value={form.status}
                        onChange={handleStatusChange}
                        disabled={loading}
                    >
                        <option value="Activo">Activo</option>
                        <option value="Borrador">Borrador</option>
                    </select>
                </div>
 
                <div className="sm:col-span-2">
                    <label className="block text-neutral-700 mb-1" htmlFor="bio">
                        Biografía
                    </label>
                    <textarea
                        id="bio"
                        name="bio"
                        rows={5}
                        className="w-full px-3 py-2 rounded-lg border"
                        placeholder="Resumen del artista, estilo, trayectoria…"
                        value={form.bio}
                        onChange={handleBioChange}
                        disabled={loading}
                    />
                </div>
 
                <div className="sm:col-span-2 flex items-center gap-3 mt-2">
                    <button
                        type="submit"
                        className="px-4 py-2 rounded-lg bg-neutral-900 text-white disabled:opacity-60"
                        disabled={!form.name || loading}
                    >
                        {loading ? "Guardando..." : "Guardar artista"}
                    </button>
 
                    <button 
                        type="button" 
                        onClick={handleReset}
                        className="px-4 py-2 rounded-lg border"
                        disabled={loading}
                    >
                        Limpiar
                    </button>
                </div>
            </form>
        </main>
        <Footer/>
        </>
    );
}