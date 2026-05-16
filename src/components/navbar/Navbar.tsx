import { Link } from "react-router-dom";
import logo from "../../assets/500px-Umbrella_Corporation_logo.svg.png";

function Navbar() {
  return (
    <header className="w-full bg-zinc-950 shadow-lg border-b border-red-900">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="flex items-center justify-between h-20">

          <div className="flex items-center gap-4">

            <img
              src={logo}
              alt="Umbrella Corporation Logo"
              className="
                w-14 
                h-14 
                object-contain
                drop-shadow-[0_0_8px_rgba(255,0,0,0.6)]
              "
            />

            <div>
                <Link to='/' className="text-2xl font-extrabold text-red-700 tracking-wide hover:text-white transition duration-500">
              <h1>
                Umbrella Corp
              </h1>
                </Link>
              <p className="text-sm text-zinc-400">
                Nosso negocio é a vida.
              </p>
            </div>
          </div>

          {/* Navegação */}
          <nav className="flex items-center gap-9">
            <Link
              to='/'
              className="
                text-zinc-300
                hover:text-red-600
                transition
                font-medium
              "
            >
              Início
            </Link>

            <Link
              to='/categorias'
              className="
                text-zinc-300
                hover:text-red-600
                transition
                font-medium
              "
            >
              Categorias
            </Link>

            <Link
              to='/cadastrarCategoria'
              className="
                text-zinc-300
                hover:text-red-600
                transition
                font-medium
              "
            >
              Cadastrar
            </Link>

            <a
              href="#"
              className="
                text-zinc-300
                hover:text-red-600
                transition
                font-medium
              "
            >
              Pesquisas
            </a>
          </nav>

        </div>
      </div>
    </header>
  );
}

export default Navbar;