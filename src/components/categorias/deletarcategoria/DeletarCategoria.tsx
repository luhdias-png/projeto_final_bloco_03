import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { buscar, deletar } from "../../../services/Service";
import type Categoria from "../../../../src/assets/models/Categoria";

function DeletarCategoria() {
  const [categoria, setCategoria] = useState<Categoria>({} as Categoria);

  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  async function buscarPorId(id: string) {
    try {
      await buscar(`/categorias/${id}`, setCategoria);
    } catch (error) {
      alert("Erro ao buscar a categoria");
    }
  }

  useEffect(() => {
    if (id !== undefined) {
      buscarPorId(id);
    }
  }, [id]);

  function retornar() {
    navigate("/categorias");
  }

  async function deletarCategoria() {
    try {
      await deletar(`/categoria/${id}`);
      alert("Categoria apagada com sucesso");
      retornar();
    } catch (error) {
      alert("Erro ao apagar a Categoria");
    }
  }

  return (
    <div
      className="
    fixed
    inset-0
    bg-black/70
    backdrop-blur-sm
    flex
    items-center
    justify-center
    z-50
    px-4
  "
    >
      <div
        className="
      bg-zinc-900
      border
      border-red-900/50
      rounded-3xl
      w-full
      max-w-lg
      overflow-hidden
      shadow-[0_0_40px_rgba(127,29,29,0.45)]
      animate-[fadeIn_0.4s_ease]
    "
      >
        {/* Header */}
        <div
          className="
        border-b
        border-zinc-800
        px-8
        py-6
        flex
        items-center
        gap-4
      "
        >
          <div
            className="
          bg-red-950/40
          border
          border-red-900/40
          p-4
          rounded-2xl
        "
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.8}
              stroke="currentColor"
              className="w-8 h-8 text-red-600"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 7.5h12m-9 0V6a1.5 1.5 0 013 0v1.5m-6 0v10.125A1.875 1.875 0 007.875 19.5h8.25A1.875 1.875 0 0018 17.625V7.5"
              />
            </svg>
          </div>

          <div>
            <h2 className="text-3xl font-black text-white">
              Deletar Categoria
            </h2>

            <p className="text-zinc-400 mt-1">
              Esta ação não poderá ser desfeita.
            </p>
          </div>
        </div>

        {/* Conteúdo */}
        <div className="p-8 space-y-6">
          <div
            className="
          bg-zinc-800/60
          border
          border-zinc-700
          rounded-2xl
          p-6
        "
          >
            <p className="text-zinc-400 text-sm mb-2">
              Categoria selecionada
            </p>

            {/* 🔥 AQUI ESTÁ A CORREÇÃO */}
            <h3 className="text-2xl font-bold text-white">
              {`${categoria.nome}`}
            </h3>

            <p className="text-zinc-500 mt-2">
              Agente biológico experimental.
            </p>
          </div>

          {/* Aviso */}
          <div
            className="
          bg-red-950/20
          border
          border-red-900/30
          rounded-2xl
          p-5
        "
          >
            <p className="text-red-400 leading-relaxed">
              Ao confirmar, todos os dados relacionados a esta categoria serão
              removidos permanentemente.
            </p>
          </div>

          {/* Botões */}
          <div className="flex gap-4 pt-2">
            <button
              onClick={retornar}
              className="
            flex-1
            border
            border-zinc-700
            hover:border-zinc-500
            bg-zinc-800
            hover:bg-zinc-700
            text-white
            py-4
            rounded-2xl
            font-semibold
            transition-all
            duration-500
          "
            >
              Cancelar
            </button>

            <button
              onClick={deletarCategoria}
              className="
            flex-1
            bg-red-700
            hover:bg-red-900
            border
            border-red-800
            hover:border-red-950
            text-white
            py-4
            rounded-2xl
            font-semibold
            shadow-lg
            hover:shadow-red-900/40
            transition-all
            duration-500
          "
            >
              Confirmar Exclusão
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DeletarCategoria;