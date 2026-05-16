import { useEffect, useState } from "react";
import CardCategoria from "../../components/categorias/cardcategorias/CardCategorias";
import type Categoria from "../../../src/assets/models/Categoria";
import { buscar } from "../../services/Service";

function Categorias() {
  const [categorias, setCategorias] = useState<Categoria[]>([]);

  async function buscarCategorias() {
    try {
      await buscar('/categoria', setCategorias, {});
    } catch (error) {
      console.error("Erro ao buscar categorias:", error);
    }
  }

  useEffect(() => {
    buscarCategorias();
  }, []);

  return (
    <main className="min-h-screen bg-zinc-950 text-white">

      {/* Header */}
      <section className="border-b border-red-900 bg-gradient-to-b from-red-950/20 to-zinc-950">
        
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">

          <div className="flex justify-center mb-6">
            <div className="bg-red-950/40 p-5 rounded-3xl border border-red-900">
            </div>
          </div>

          <h1 className="text-5xl font-black mb-6">
            Categorias da
            <span className="text-red-700"> Umbrella</span>
          </h1>

          <p className="text-zinc-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Explore os setores responsáveis pelas pesquisas,
            operações e avanços científicos da Umbrella Corporation.
          </p>
        </div>
      </section>

      {/* Categorias */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categorias.map((categoria) => (
            <CardCategoria key={categoria.id} categoria={categoria} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Categorias;