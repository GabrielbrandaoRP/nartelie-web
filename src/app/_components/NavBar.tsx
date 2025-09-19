import Image from 'next/image'
import logoNartelie from '../../../public/logo-nartelie.png'
import Link from 'next/link'

const NavBar = () => {
  return (
    <nav className='fixed flex items-center justify-between px-4 py-2 h-25 w-full rounded-b-3xl bg-white'>
      <div>
        <Image
          src={logoNartelie}
          alt='Logo Nartêlie'
          height={60}
          width={60}
        />
      </div>

      <ul className='flex gap-3 justify-around'>
        <li><Link href="#sobre-nos" className='text-blue text-xl font-normal'>Sobre nós</Link></li>
        <li><Link href="#produtos" className='text-blue text-xl font-normal'>Produtos</Link></li>
        <li><Link href="#colecoes" className='text-blue text-xl font-normal'>Colecoes</Link></li>
        <li><Link href="#contato" className='text-blue text-xl font-normal'>Contato</Link></li>
        
      </ul>
    </nav>
  )
}

export default NavBar