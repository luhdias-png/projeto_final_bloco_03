import { FacebookLogoIcon, InstagramLogoIcon, YoutubeLogoIcon } from "@phosphor-icons/react";
import logo from "../../assets/500px-Umbrella_Corporation_logo.svg.png";
import { Link } from "react-router-dom";


function Footer() {
  return (
    <footer className="w-full bg-zinc-950 border-t border-red-900">
      
      <div className="max-w-7xl mx-auto px-6 py-10">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          <div className="flex flex-col gap-4">
            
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
                <h2 className="text-2xl font-extrabold text-red-700 hover:text-white transition duration-500">
                  Umbrella Corp
                </h2>

                <p className="text-sm text-zinc-400">
                  Nosso negocio é a vida
                </p>
              </div>
            </div>

            <p className="text-zinc-500 text-sm leading-relaxed">
              Líder mundial em biotecnologia, inovação farmacêutica
              e pesquisas avançadas.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white mb-4">
              Navegação
            </h3>

            <ul className="flex flex-col gap-3 text-zinc-400">
              <li>
                <Link
                to='/'
                  className="hover:text-red-600 transition"
                >
                  Início
                </Link>
              </li>

              <li>
                <Link
                to='categorias'
                  className="hover:text-red-600 transition"
                >
                  Categorias
                </Link>
              </li>

              <li>
                <a
                  href="#"
                  className="hover:text-red-600 transition"
                >
                  Pesquisas
                </a>
              </li>

            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white mb-4">
              Redes Sociais
            </h3>

            <div className="flex items-center gap-4">

              <a
                href="#"
                className="
                  bg-zinc-900
                  p-3
                  rounded-xl
                  text-zinc-300
                  hover:text-red-600
                  hover:border-red-700
                  border
                  border-zinc-800
                  transition duration-500
                "
              >
                <FacebookLogoIcon size={20} weight="bold" />
              </a>

              <a
                href="#"
                className="
                  bg-zinc-900
                  p-3
                  rounded-xl
                  text-zinc-300
                  hover:text-red-600
                  hover:border-red-700
                  border
                  border-zinc-800
                  transition duration-500
                "
              >
                <InstagramLogoIcon size={20} weight="bold" />
              </a>

              <a
                href="#"
                className="
                  bg-zinc-900
                  p-3
                  rounded-xl
                  text-zinc-300
                  hover:text-red-600
                  hover:border-red-700
                  border
                  border-zinc-800
                  transition duration-500
                "
              >
                <YoutubeLogoIcon size={20} weight="bold" />
              </a>
            </div>
          </div>
        </div>

        <div
          className="
            border-t
            border-zinc-800
            mt-10
            pt-6
            text-center
            text-zinc-500
            text-sm
          "
        >
          © 2026 Umbrella Corporation — Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}

export default Footer;