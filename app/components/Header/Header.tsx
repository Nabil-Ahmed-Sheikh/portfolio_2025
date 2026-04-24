'use client'
import { useState } from 'react'
import Link from 'next/link'
import styles from './header.module.css'
import { SquareChevronDown, SquareChevronUp } from 'lucide-react'
import HeaderMenu from '../HeaderMenu/HeaderMenu'
import Image from 'next/image'
import logo from '../../../public/initial.svg'

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className={styles.header}>
      <Link href="/">
        <Image className={styles.logo} width={40} height={40} src={logo} alt="Logo" />
      </Link>
      <button className={styles.dropdownBtn} onClick={() => setIsOpen(!isOpen)}>
        {isOpen
          ? <SquareChevronDown className={styles.dropdownIcon} />
          : <SquareChevronUp className={styles.dropdownIcon} />
        }
      </button>
      <HeaderMenu isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </div>
  )
}

export default Header
