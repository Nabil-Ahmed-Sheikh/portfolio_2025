import React from 'react'
import Link from 'next/link'
import styles from './verticalButton.module.css'

interface VerticalButtonProps {
    name?: string;
    href?: string;
    external?: boolean;
    onClick?: () => void;
    top?: string | number;
}

const VerticalButton: React.FC<VerticalButtonProps> = ({ name, href, external = false, onClick, top = "20%" }) => {
  const style = { top: `${top}` };

  if (href && !external) {
    return (
      <Link href={href} className={styles.button} style={style}>
        {name}
      </Link>
    );
  }

  if (href && external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={styles.button} style={style}>
        {name}
      </a>
    );
  }

  return (
    <button className={styles.button} style={style} onClick={onClick}>
      {name}
    </button>
  );
}

export default VerticalButton
