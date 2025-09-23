'use client'
import Image from 'next/image'
import logoNartelie from '../../assets/logo-n-nartelie.png'
import Link from 'next/link'
import { useState } from 'react'
import NavItem, { NavItemInterface } from './NavItem'
import { usePathname } from 'next/navigation'
import { FaBars, FaXmark } from "react-icons/fa6";

const NavBar = () => {
  const [openMenu, setOpenMenu] = useState<boolean>(false)

  const items: NavItemInterface[] = [
    { url: '#produtos', label: 'Produtos' },
    { url: '#colecoes', label: 'Coleções' },
    { url: '#contato', label: 'Contato' }
  ]

  const pathname = usePathname();
  return (
    <nav className='absolute flex items-center justify-between px-5 py-2 h-[20%] w-full rounded-b-3xl bg-white'>
      <Link href={"/"} className='flex items-center gap-3'>
        <Image
          src={logoNartelie}
          alt='Nartêlie'
          height={65}
          width={65}
          priority={true}
          quality={100}
        />
        <p className='text-blue text-3xl'>|</p>
        <h1 className='text-blue text-xl'>Narteliê Papelaria Personalizada</h1>
      
      </Link>

      {/* Menu Desktop */}
      <ul className={`md:flex items-center md:gap-5 hidden ${openMenu ? 'block' : ''}`} >

        {items.map((item, index) => (
          <NavItem
            key={index}
            url={item.url}
            label={item.label}
            isActive={pathname === item.url}
          />
            
        ))}
      </ul>

      {/* Menu mobile */}
      {openMenu && (
        <ul className='fixed flex flex-col justify-evenly items-center bg-white gap-2 
        left-142  h-60 top-20 p-2 space-y-2 rounded-2xl' >
        {items.map((item, index) => (
          <NavItem
            key={index}
            url={item.url}
            label={item.label}
            isActive={pathname === item.url}
          /> 
        ))}
        </ul>
      )}
      <button
        onClick={() => setOpenMenu(!openMenu)}
        className='md:hidden cursor-pointer hover:bg-black'>
        {openMenu ? <FaXmark size={40} color='#3e719e' /> :
          <FaBars size={40} color='#3e719e' />}

      </button>
    </nav>
  )
}

export default NavBar