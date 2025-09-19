import Image from "next/image";
import NavBar from "./_components/NavBar";

export default function Home() {
  return (
    <main>
      <section id="sobre-nos" className="bg-zinc-400 h-screen flex items-center justify-center">
        <h1>Sobre nós</h1>
      </section>
      <section id="produtos" className="bg-zinc-500 h-screen flex items-center justify-center">
        <h1>Produtos</h1>
      </section>
      <section id="colecoes" className="bg-zinc-600 h-screen flex items-center justify-center">
        <h1>Coleções</h1>
      </section>
      <section id="contato" className="bg-zinc-700 h-screen flex items-center justify-center">
        <h1 className="text-zinc-200">Contato</h1>
      </section>
    </main>
  );
}
