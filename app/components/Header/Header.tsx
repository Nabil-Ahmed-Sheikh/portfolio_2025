'use client'
import { useState } from 'react'
import styles from './header.module.css'
import {SquareChevronDown, SquareChevronUp} from 'lucide-react'
import HeaderMenu from '../HeaderMenu/HeaderMenu'
import Image from 'next/image'
import logo from '../../../public/initial.svg'
import { useRouter } from "next/navigation";


const Header = () => {

  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  const router = useRouter();

  const handleHomeClick = () => {
    router.push("/");
  };

  return (
    <div className={styles.header} >
      <Image onClick={handleHomeClick} className={styles.logo} width={40} height={40} src={logo} alt="Logo" />
      {/* <p className={styles.heading}>NABIL</p> */}
      <button className={styles.dropdownBtn}>
        { isOpen ? 
          (<SquareChevronDown className={styles.dropdownIcon} onClick={toggleMenu}  />) : (<SquareChevronUp className={styles.dropdownIcon} onClick={toggleMenu} />)
        }
      </button>
      <HeaderMenu isOpen={isOpen} />
    </div>
  )
}

export default Header
