import { useEffect, useState, type ChangeEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type Categoria from "../../../../models/Categoria";
import { atualizar, buscar, cadastrar } from "../../../services/Service";

function FormCategoria() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const [categoria, setCategoria] = useState<Categoria>({
    nome: '',
    descricao: '',
    preco: 0,
    ativo: true,
    quantidade: 0,
    fabricante: '',
  });

  async function buscarPorId(id: string) {
    try {
      await buscar(`/categoria/${id}`, setCategoria,);
    } catch (error) {
      console.error("Erro ao buscar categoria:", error);
    }
  }

  useEffect(() => {
    if (id !== undefined) {
      buscarPorId(id);
    }
  }, [id]);

  function atualizarEstado(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value, type } = e.target;
    
    setCategoria({
      ...categoria,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    });
  }

  async function gerarNovaCategoria(e: ChangeEvent<HTMLFormElement>) {
    e.preventDefault();

    // Convert types if necessary
    const dados = {
      ...categoria,
      preco: Number(categoria.preco),
      quantidade: Number(categoria.quantidade),
    };

    if (id !== undefined) {
      try {
        await atualizar(`/categoria`, dados, setCategoria, {});
        alert('Categoria atualizada com sucesso');
        navigate('/categorias');
      } catch (error) {
        alert('Erro ao atualizar a Categoria');
      }
    } else {
      try {
        await cadastrar(`/categoria/cadastrar`, dados, setCategoria, {});
        alert('Categoria cadastrada com sucesso');
        navigate('/categorias');
      } catch (error) {
        alert('Erro ao cadastrar a Categoria');
      }
    }
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-[0_0_35px_rgba(127,29,29,0.15)]">
        <h1 className="text-4xl font-black mb-6 text-center">
          {id !== undefined ? 'Editar' : 'Cadastrar'} Categoria
        </h1>

        <form onSubmit={gerarNovaCategoria} className="space-y-6">
          <div>
            <label htmlFor="nome" className="block text-sm font-medium text-zinc-400 mb-2">Nome</label>
            <input
              type="text"
              id="nome"
              name="nome"
              value={categoria.nome}
              onChange={atualizarEstado}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 text-white focus:outline-none focus:border-red-700 transition-colors"
              required
            />
          </div>

          <div>
            <label htmlFor="descricao" className="block text-sm font-medium text-zinc-200 mb-2">Descrição</label>
            <textarea
              id="descricao"
              name="descricao"
              value={categoria.descricao}
              onChange={atualizarEstado}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 text-white focus:outline-none focus:border-red-700 transition-colors h-32"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="preco" className="block text-sm font-medium text-zinc-400 mb-2">Preço</label>
              <input
                type="number"
                step="0.01"
                id="preco"
                name="preco"
                value={categoria.preco}
                onChange={atualizarEstado}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 text-white focus:outline-none focus:border-red-700 transition-colors"
                required
              />
            </div>

            <div>
              <label htmlFor="quantidade" className="block text-sm font-medium text-zinc-400 mb-2">Quantidade</label>
              <input
                type="number"
                id="quantidade"
                name="quantidade"
                value={categoria.quantidade}
                onChange={atualizarEstado}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 text-white focus:outline-none focus:border-red-700 transition-colors"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="fabricante" className="block text-sm font-medium text-zinc-400 mb-2">Fabricante</label>
            <input
              type="text"
              id="fabricante"
              name="fabricante"
              value={categoria.fabricante}
              onChange={atualizarEstado}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-3 text-white focus:outline-none focus:border-red-700 transition-colors"
              required
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="ativo"
              name="ativo"
              checked={categoria.ativo}
              onChange={atualizarEstado}
              className="w-5 h-5 accent-red-700"
            />
            <label htmlFor="ativo" className="text-sm font-medium text-zinc-400">Ativo</label>
          </div>

          <button
            type="submit"
            className="w-full bg-red-700 hover:bg-red-800 text-white font-semibold py-3 rounded-xl transition-colors duration-300"
          >
            {id !== undefined ? 'Atualizar' : 'Cadastrar'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default FormCategoria;
