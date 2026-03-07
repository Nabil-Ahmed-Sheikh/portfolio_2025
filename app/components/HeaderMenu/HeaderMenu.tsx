"use client"
import React from 'react'
import styles from './headerMenu.module.css'
import { useRouter } from "next/navigation";

interface HeaderMenuProps {
  isOpen: boolean;
}

const HeaderMenu = ( { isOpen } : HeaderMenuProps ) => {

  const router = useRouter();
  
    const handleHomeClick = () => {
      router.push("/");
    };

  return (
    <div className={styles.menu} style={{ display: isOpen ? 'block' : 'none' }}>
        <ul className={styles.menuList}>
            <li className={styles.menuItem} onClick={handleHomeClick}>
                Home
            </li>
            <li className={styles.menuItem} onClick={() => router.push("/projects")}>
                Projects
            </li>
            <li className={styles.menuItem} onClick={() => router.push("/contact")}>
                Contact
            </li>
        </ul>
    </div>
  )
}

export default HeaderMenu
