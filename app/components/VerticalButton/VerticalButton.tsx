import React from 'react'
import styles from './verticalButton.module.css'

interface VerticalButtonProps {
    name?: string;
    onClick?: () => void;
    top?: string | number;
}

const VerticalButton: React.FC<VerticalButtonProps> = ({ name, onClick, top="20%" }) => {
  return (
    <button className={styles.button} style={{top: `${top}`}} onClick={onClick}>
      {name}
    </button>
  )
}

export default VerticalButton
