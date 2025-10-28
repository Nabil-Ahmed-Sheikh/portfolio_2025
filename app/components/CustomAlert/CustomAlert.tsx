'use client'
import { useState, useEffect } from 'react';
import styles from './customAlert.module.css'

interface CustomAlertProps {
    message: string;
    isOpen: boolean;
    onClose: () => void;
}

const CustomAlert = ({ message, isOpen, onClose }: CustomAlertProps) => {
    const [visible, setVisible] = useState(isOpen);

    const handleClose = () => {
        setVisible(false);
        onClose();
    }

    useEffect(() => {
        setVisible(isOpen);
        if (isOpen) {
            const timer = setTimeout(() => {
                handleClose();
            }, 2000);
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    if (!visible) return null;

  return (
    <div className={styles.alertContainer} onClick={handleClose}>
      {message}
    </div>
  )
}

export default CustomAlert
