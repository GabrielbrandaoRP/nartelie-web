'use client'

import Image from 'next/image'
import logoNartelie from '../../assets/logo-n-nartelie.png'
import Link from 'next/link'
import { useState } from 'react'
import { Menu } from 'lucide-react'

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className='absolute flex items-center justify-between px-5 py-2 h-[20%] w-full rounded-b-3xl bg-white'>
      <Link href={"/"} className='flex items-center gap-3'>
        <Image
          src={logoNartelie}
          alt='Logo Nartêlie'
          height={65}
          width={65}
          priority={true}
          quality={100}
        />
        <p className='text-blue text-3xl'>|</p>
        <h1 className='text-blue text-xl'>Narteliê Papelaria Personalizada</h1>
      
      </Link>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="block md:hidden focus:outline-none"
      >
       <Menu />


      </button>
      {/* Menu tela grande */}
      <ul className={`${isOpen ? 'block' : 'hidden'} md:flex md:items-center md:space-x-4 w-full md:w-auto mt-4 md:mt-0 absolute md:relative top-full left-0 bg-gray-900 md:bg-transparent p-4 md:p-0`}>
        <li>
          <Link href="#produtos" className='text-blue text-xl font-normal'>
            Produtos
          </Link>
        </li>
        <li>
          <Link href="#colecoes" className='text-blue text-xl font-normal'>
            Colecoes
          </Link>
        </li>
        <li>
          <Link href="#contato" className='text-blue text-xl font-normal'>
            Contato
          </Link>
        </li>
      </ul>
    </nav>
  )
}

export default NavBar