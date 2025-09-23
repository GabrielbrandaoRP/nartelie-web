import Link from 'next/link'
import React from 'react'

export interface NavItemInterface {
  url: string;
  label: string;
  isActive?: boolean;
 }

const NavItem = (props: NavItemInterface) => {
  return (
    <li>
      <Link href={props.url} className={`text-blue text-xl font-normal ${props.isActive ? 'active:border-b-2 active:border-b-blue' : ''}`}>
        {props.label}
      </Link>
    </li>
  )
}

export default NavItem