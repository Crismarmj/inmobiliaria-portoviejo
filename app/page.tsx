"use client"; 

import { useState } from "react"; 
import propiedades from "./propiedades.json";

export default function Home() {
  // 1. Dos memorias (estados): una para el precio y otra nueva para el texto
  const [precioMaximo, setPrecioMaximo] = useState<number | null>(null);
  const [busqueda, setBusqueda] = useState<string>("");

  // 2. Lógica de filtrado doble combinada
  const propiedadesFiltradas = propiedades.filter((propiedad) => {
    // Primer filtro: ¿Cumple con el precio?
    const pasaPrecio = precioMaximo ? propiedad.precio <= precioMaximo : true;
    
    // Segundo filtro: ¿El título o la ubicación contienen lo que escribió el usuario?
    const textoMinusculas = busqueda.toLowerCase();
    const pasaTexto = 
      propiedad.titulo.toLowerCase().includes(textoMinusculas) ||
      propiedad.ubicacion.toLowerCase().includes(textoMinusculas);
    
    // La propiedad solo se muestra si pasa AMBOS filtros
    return pasaPrecio && pasaTexto;
  });

  const contactarPorWhatsApp = (tituloPropiedad: string) => {
    const telefono = "593960687428"; 
    const texto = `Hola Inmobiliaria Portoviejo, estoy interesado en la propiedad: "${tituloPropiedad}". Me gustaría recibir más información.`;
    const textoFormateado = encodeURIComponent(texto);
    const enlaceWhatsApp = `https://wa.me/${telefono}?text=${textoFormateado}`;
    window.open(enlaceWhatsApp, "_blank");
  };

  return (
    <main className="min-h-screen bg-slate-950 p-6 md:p-12 flex flex-col gap-8 max-w-5xl mx-auto">
      
      {/* CABECERA (Logo) */}
      <div className="w-full bg-slate-900 border border-slate-800 h-24 flex items-center justify-center rounded-xl shadow-xl">
        <span className="text-xl font-bold text-blue-400 tracking-widest uppercase">
          Inmobiliaria Portoviejo
        </span>
      </div>

      {/* SECCIÓN DE BIENVENIDA */}
      <div className="w-full bg-gradient-to-br from-slate-900 to-blue-950 border border-slate-800 p-8 rounded-xl shadow-xl text-center">
        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-wide uppercase">
          Catálogo de Propiedades
        </h1>
        <p className="text-slate-400 mt-2 text-md">
          Encuentra tu próximo hogar o terreno con asesoría legal municipal incluida.
        </p>
      </div>

      {/* CONTENEDOR DE FILTROS (Buscador + Botones) */}
      <div className="w-full bg-slate-900 border border-slate-800 p-6 rounded-xl flex flex-col gap-4 shadow-md">
        
        {/* NUEVO: INPUT DE BÚSQUEDA POR TEXTO */}
        <div className="relative w-full">
          <input
            type="text"
            placeholder="🔍 Buscar por título o ubicación (ej: Crucita, Avenida, Norte...)"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)} // Guarda lo que el usuario escribe
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors shadow-inner"
          />
          {/* Botón para limpiar la búsqueda rápido si escribe algo */}
          {busqueda && (
            <button 
              onClick={() => setBusqueda("")}
              className="absolute right-4 top-3 text-xs bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white px-2 py-1 rounded transition-colors"
            >
              Borrar
            </button>
          )}
        </div>

        <hr className="border-slate-800 my-1" />

        {/* SECCIÓN DE BOTONES DE PRECIO */}
        <div className="flex flex-col sm:flex-row items-center gap-4 justify-between">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Filtrar por Presupuesto:
          </span>
          
          <div className="flex flex-wrap gap-2 w-full sm:w-auto">
            <button
              onClick={() => setPrecioMaximo(null)}
              className={`flex-1 sm:flex-initial px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                precioMaximo === null
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-900/50 scale-105"
                  : "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white"
              }`}
            >
              Todas
            </button>

            <button
              onClick={() => setPrecioMaximo(50000)}
              className={`flex-1 sm:flex-initial px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                precioMaximo === 50000
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-900/50 scale-105"
                  : "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white"
              }`}
            >
              Menos de $50k
            </button>

            <button
              onClick={() => setPrecioMaximo(90000)}
              className={`flex-1 sm:flex-initial px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                precioMaximo === 90000
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-900/50 scale-105"
                  : "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white"
              }`}
            >
              Menos de $90k
            </button>
          </div>
        </div>
      </div>

      {/* EL BUCLE MÁGICO CON ALERTA DE NO RESULTADOS */}
      {propiedadesFiltradas.length === 0 ? (
        <div className="text-center py-12 bg-slate-900 border border-slate-800 rounded-xl">
          <p className="text-slate-400 text-lg">No se encontraron propiedades que coincidan con tu búsqueda.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {propiedadesFiltradas.map((propiedad) => (
            <div 
              key={propiedad.id} 
              className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-md flex flex-col justify-between hover:border-blue-500 transition-all"
            >
              {/* FOTO DE LA PROPIEDAD */}
              <div className="w-full h-52 relative bg-slate-800">
                <img 
                  src={propiedad.imagen} 
                  alt={propiedad.titulo}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* CONTENIDO TEXTUAL */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="text-xl font-bold text-white line-clamp-1">{propiedad.titulo}</h3>
                    <span className="bg-blue-900 text-blue-300 text-xs font-semibold px-2.5 py-0.5 rounded shrink-0">
                      {propiedad.garage === "No tiene" ? "Sin Garage" : "Con Garage"}
                    </span>
                  </div>
                  
                  <p className="text-blue-400 font-extrabold text-2xl mt-2">
                    ${propiedad.precio.toLocaleString()}
                  </p>
                  
                  <p className="text-slate-400 text-sm mt-2">
                    📍 {propiedad.ubicacion}
                  </p>
                  
                  <div className="mt-4 pt-4 border-t border-slate-800 text-sm text-slate-300">
                    <p><strong>Habitaciones:</strong> {propiedad.habitaciones}</p>
                    <p className="mt-1"><strong>Acabados:</strong> {propiedad.acabados}</p>
                  </div>
                </div>

                <button 
                  onClick={() => contactarPorWhatsApp(propiedad.titulo)}
                  className="w-full mt-6 bg-slate-800 hover:bg-green-600 text-white font-medium py-2.5 rounded-lg text-sm transition-colors uppercase tracking-wider"
                >
                  Solicitar Información
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

    </main>
  );
}