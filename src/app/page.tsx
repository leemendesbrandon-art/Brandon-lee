"use client"

import { Play, Info, Search, Bell, User } from "lucide-react"
import { useState } from "react"

export default function Home() {
  const [hoveredMovie, setHoveredMovie] = useState<number | null>(null)

  const featuredMovie = {
    title: "Stranger Things",
    description: "Quando um garoto desaparece, uma pequena cidade descobre um mistério envolvendo experimentos secretos, forças sobrenaturais aterrorizantes e uma garota muito estranha.",
    image: "https://images.unsplash.com/photo-1574267432644-f610a4ab5be8?w=1200&h=600&fit=crop"
  }

  const movies = [
    { id: 1, title: "The Witcher", image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=300&h=450&fit=crop" },
    { id: 2, title: "Breaking Bad", image: "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=300&h=450&fit=crop" },
    { id: 3, title: "Dark", image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=300&h=450&fit=crop" },
    { id: 4, title: "Peaky Blinders", image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=300&h=450&fit=crop" },
    { id: 5, title: "The Crown", image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=300&h=450&fit=crop" },
    { id: 6, title: "Narcos", image: "https://images.unsplash.com/photo-1574267432644-f610a4ab5be8?w=300&h=450&fit=crop" },
  ]

  const categories = [
    { name: "Em Alta", movies: movies },
    { name: "Séries Originais", movies: movies.slice(0, 5) },
    { name: "Ação e Aventura", movies: movies.slice(1, 6) },
    { name: "Documentários", movies: movies.slice(2, 6) },
  ]

  return (
    <div className="min-h-screen bg-[#141414] text-white">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-gradient-to-b from-black to-transparent">
        <div className="flex items-center justify-between px-4 md:px-12 py-4">
          <div className="flex items-center gap-8">
            <h1 className="text-2xl md:text-3xl font-bold text-[#E50914]">NETFLESH</h1>
            <nav className="hidden md:flex gap-6 text-sm">
              <a href="#" className="hover:text-gray-300 transition">Início</a>
              <a href="#" className="hover:text-gray-300 transition">Séries</a>
              <a href="#" className="hover:text-gray-300 transition">Filmes</a>
              <a href="#" className="hover:text-gray-300 transition">Bombando</a>
              <a href="#" className="hover:text-gray-300 transition">Minha Lista</a>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <Search className="w-5 h-5 cursor-pointer hover:text-gray-300 transition" />
            <Bell className="w-5 h-5 cursor-pointer hover:text-gray-300 transition" />
            <User className="w-5 h-5 cursor-pointer hover:text-gray-300 transition" />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[70vh] md:h-[85vh]">
        <div className="absolute inset-0">
          <img 
            src={featuredMovie.image}
            alt={featuredMovie.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#141414] to-transparent" />
        </div>
        
        <div className="relative h-full flex items-center px-4 md:px-12">
          <div className="max-w-xl space-y-4 md:space-y-6">
            <h2 className="text-4xl md:text-6xl font-bold">{featuredMovie.title}</h2>
            <p className="text-sm md:text-lg text-gray-200 line-clamp-3">
              {featuredMovie.description}
            </p>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 bg-white text-black px-6 md:px-8 py-2 md:py-3 rounded hover:bg-gray-200 transition font-semibold">
                <Play className="w-5 h-5 fill-current" />
                Assistir
              </button>
              <button className="flex items-center gap-2 bg-gray-500/70 text-white px-6 md:px-8 py-2 md:py-3 rounded hover:bg-gray-500/50 transition font-semibold">
                <Info className="w-5 h-5" />
                Mais Informações
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="px-4 md:px-12 pb-20 space-y-12">
        {categories.map((category, categoryIndex) => (
          <div key={categoryIndex}>
            <h3 className="text-xl md:text-2xl font-semibold mb-4">{category.name}</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 md:gap-3">
              {category.movies.map((movie) => (
                <div
                  key={movie.id}
                  className="relative group cursor-pointer transition-transform duration-300 hover:scale-105"
                  onMouseEnter={() => setHoveredMovie(movie.id)}
                  onMouseLeave={() => setHoveredMovie(null)}
                >
                  <img
                    src={movie.image}
                    alt={movie.title}
                    className="w-full h-40 md:h-48 object-cover rounded"
                  />
                  {hoveredMovie === movie.id && (
                    <div className="absolute inset-0 bg-black/80 rounded flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play className="w-12 h-12 text-white" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 px-4 md:px-12 py-8 text-gray-400 text-sm">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
            <div className="space-y-2">
              <a href="#" className="block hover:underline">Perguntas Frequentes</a>
              <a href="#" className="block hover:underline">Relações com Investidores</a>
              <a href="#" className="block hover:underline">Formas de Assistir</a>
            </div>
            <div className="space-y-2">
              <a href="#" className="block hover:underline">Central de Ajuda</a>
              <a href="#" className="block hover:underline">Carreiras</a>
              <a href="#" className="block hover:underline">Termos de Uso</a>
            </div>
            <div className="space-y-2">
              <a href="#" className="block hover:underline">Conta</a>
              <a href="#" className="block hover:underline">Resgatar Cartão Pré-Pago</a>
              <a href="#" className="block hover:underline">Privacidade</a>
            </div>
            <div className="space-y-2">
              <a href="#" className="block hover:underline">Media Center</a>
              <a href="#" className="block hover:underline">Comprar Cartão Pré-Pago</a>
              <a href="#" className="block hover:underline">Entre em Contato</a>
            </div>
          </div>
          <p className="text-xs">© 2024 Netflesh, Inc.</p>
        </div>
      </footer>
    </div>
  )
}
