import logo from "../../assets/500px-Umbrella_Corporation_logo.svg.png";
import { Link } from "react-router-dom";


function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">

      <section className="relative overflow-hidden">
        
        <div className="absolute inset-0 bg-gradient-to-b from-red-950/30 to-black"></div>

        <div className="max-w-7xl mx-auto px-6 py-24 relative z-10">
          
          <div className="grid lg:grid-cols-2 gap-14 items-center">

            <div className="flex flex-col gap-8">

              <div>
                <h1 className="text-5xl md:text-7xl font-black leading-tight">
                  Umbrella
                  <span className="text-red-700"> Corporation</span>
                </h1>

                <p className="text-zinc-400 text-lg mt-6 leading-relaxed max-w-xl">
                  Liderando o futuro em
                  desenvolvimento farmacêutico e inovação científica
                  mundial.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">

                <Link
                to='/categorias'
                  className="
                    bg-red-700
                    hover:bg-black transition duration-1000 cursor-pointer
                    px-8
                    py-4
                    rounded-2xl
                    font-semibold
                    flex
                    items-center
                    gap-2
                    transition
                    shadow-lg
                    shadow-red-900/30
                  "
                >
                  Conheça nossos projetos
                </Link>

<a
  href="https://residentevil.fandom.com/wiki/Umbrella_Corporation"
  target="_blank"
  rel="noopener noreferrer"
  className="
    border
    border-zinc-700
    hover:border-red-700
    hover:bg-red-600/80
    transition
    duration-500
    px-8
    py-4
    rounded-2xl
    font-semibold
    inline-block
  "
>
  Saiba mais
</a>
              </div>
            </div>

            <div className="flex justify-center">
              
              <div
                className="
                  relative
                  bg-transparent
                  p-10
                "
              >

                <img
                  src={logo}
                  alt="Umbrella Corporation"
                  className="
                    w-72
                    md:w-96
                    object-contain
                    relative
                    z-10
                    drop-shadow-[0_0_30px_rgba(255,0,0,0.4)]
                    animate-spin [animation-duration:100s]
                    hover:[animation-play-state:paused]
                  "
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid md:grid-cols-3 gap-8">

          <div
            className="
              bg-zinc-900
              border
              border-zinc-800
              hover:border-red-800
              rounded-3xl
              p-8
              transition
              group
            "
          >
            <div
              className="
                bg-red-600/20
                w-fit
                p-4
                rounded-2xl
                mb-6
              "
            >
            </div>

                <h1 className="text-white"> oie</h1>
            </div>
        </div>
      </section>
    </main>
  );
}

export default Home;