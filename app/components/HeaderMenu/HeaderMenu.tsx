import React from 'react'
import styles from './headerMenu.module.css'

interface HeaderMenuProps {
  isOpen: boolean;
}

const HeaderMenu = ( { isOpen } : HeaderMenuProps ) => {
  return (
    <div className={styles.menu} style={{ display: isOpen ? 'block' : 'none' }}>
        <ul className={styles.menuList}>
            <li className={styles.menuItem}>Home</li>
            <li className={styles.menuItem}>About</li>
            <li className={styles.menuItem}>Projects</li>
            <li className={styles.menuItem}>Contact</li>
        </ul>
    </div>
  )
}

export default HeaderMenu
