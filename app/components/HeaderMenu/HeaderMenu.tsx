"use client"
import React from 'react'
import Link from 'next/link'
import styles from './headerMenu.module.css'

interface HeaderMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const HeaderMenu = ({ isOpen, onClose }: HeaderMenuProps) => {
  return (
    <div className={styles.menu} style={{ display: isOpen ? 'block' : 'none' }}>
      <ul className={styles.menuList}>
        <li className={styles.menuItem} onClick={onClose}>
          <Link href="/">Home</Link>
        </li>
        <li className={styles.menuItem} onClick={onClose}>
          <Link href="/projects">Projects</Link>
        </li>
        <li className={styles.menuItem} onClick={onClose}>
          <Link href="/contact">Contact</Link>
        </li>
      </ul>
    </div>
  )
}

export default HeaderMenu
