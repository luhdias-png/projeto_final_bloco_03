import { Link } from "react-router-dom";
import type Categoria from "../../../../models/Categoria";

interface CardCategoriaProps{
  categoria: Categoria
}

function CardCategoria({categoria}:CardCategoriaProps) {



  return (
    <div
      className="
        bg-zinc-900
        border
        border-zinc-800
        hover:border-red-800
        rounded-3xl
        overflow-hidden
        transition-all
        duration-500
        hover:-translate-y-2
        hover:shadow-[0_0_35px_rgba(127,29,29,0.35)]
      "
    >
      {/* Header */}
      <div
        className="
          border-b
          border-zinc-800
          p-6
          flex
          items-center
          gap-4
        "
      >
        <div
          className="
            bg-red-950/30
            border
            border-red-900/40
            p-4
            rounded-2xl
            text-red-600
          "
        >
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white">
            {categoria.nome}
          </h2>

          <span
            className={`
              text-sm
              font-medium
              ${
                categoria.ativo
                  ? "text-green-500"
                  : "text-red-500"
              }
            `}
          >
            {categoria.ativo
              ? "Ativo"
              : "Inativo"}
          </span>
        </div>
      </div>

      {/* Conteúdo */}
      <div className="p-6 flex flex-col gap-5">

      <p className='p-8 text-3xl bg-slate-800 h-full rounded-2xl'>{categoria.nome}</p>

        {/* Informações */}
        <div className="space-y-3">

          <div className="flex justify-between">
            <span className="text-zinc-500">
              Fabricante
            </span>

            <span className="text-white font-medium">
              {categoria.fabricante}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-zinc-500">
              Quantidade
            </span>

            <span className="text-white font-medium">
              {categoria.quantidade}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-zinc-500">
              Preço
            </span>

            <span className="text-red-500 font-bold">
              R$ {categoria.preco}
            </span>
          </div>

        </div>

        {/* Botão */}
        <div className="flex justify-around">
        <button
          className="
            mt-4
            w-35
            bg-green-600
            border
            border-zinc-700
            hover:border-green-900
            hover:bg-green-900
            py-3
            rounded-2xl
            font-semibold
            text-white
            transition-all
            duration-500
          "
        >
          Atualizar
        </button>  
        
        <Link
        to={`/deletarcategoria/${categoria.id}`}          
          className="
          text-center
          mt-4
            w-35
            bg-red-600
            border
            border-zinc-700
            hover:border-red-900
            hover:bg-red-900
            py-3
            rounded-2xl
            font-semibold
            text-white
            transition-all
            duration-500
          "
        >
          Deletar
        </Link>
            </div>
      </div>
    </div>
  );
}

export default CardCategoria;