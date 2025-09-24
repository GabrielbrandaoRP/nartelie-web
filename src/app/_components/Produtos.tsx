import React from 'react'
import agendaSaoJose from '../../assets/agenda-s-jose.jpg'
import Image from 'next/image'
const Produtos = () => {
  return (
    <div id='produtos' className="bg-blue h-screen flex gap-4 items-center justify-center px-6">
      <div>
        <h1 className='text-white text-2xl font-bold'>Conheça os nossos produtos</h1>
        <p>Agendas personlizadas para todos os tipos <br /> de gostos(texto alternativo)</p>
      </div>

      <div>
        <div className=''>
          <Image src={agendaSaoJose}
            alt="Agenda São José"
            width={200}
            height={200}
            className='rounded-2xl'/>
        </div>
      </div>
    </div>
  )
}

export default Produtos