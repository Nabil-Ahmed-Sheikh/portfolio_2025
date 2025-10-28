'use client'
import { useRef, useState } from 'react'
import Image from 'next/image'
import nabil_image  from "../../../public/hat.jpg"
import nabil_image2  from "../../../public/hat_cooler.png"
import styles from './heroSection.module.css'
import { Copy } from 'lucide-react'
import { motion } from 'motion/react'
// import Video from '../Video/Video'
import gsap from 'gsap';
import { useGSAP } from '@gsap/react'
import CustomAlert from '../CustomAlert/CustomAlert'
import { FaGithub, FaLinkedin } from "react-icons/fa";
// import git and linkedin icons



const HeroSection = () => {
  const container = useRef(null);
  const [alertOpen, setAlertOpen] = useState(false);
  const copylink = (text: string) => {
    navigator.clipboard.writeText(text);
    setAlertOpen(true);
  };

  const [clickedPhoto, setClickedPhoto] = useState(false);

  const handlePhotoClick = () => {
      setClickedPhoto(!clickedPhoto);
  }


  useGSAP(() => {
    gsap.to(`.${styles.profileImage}`, {
        rotate: 20,
        duration: 2,
        repeat: -1,
        ease: "linear",
        yoyo: true,
      });
    }, { scope: container });

  return (
    <div className={styles.heroSection}>
      <CustomAlert 
        message="Email copied to clipboard!" 
        isOpen={alertOpen} 
        onClose={() => setAlertOpen(false)} 
      />
      <div className={styles.heroContainer}>
        <div className={styles.nameContainer}>
            <motion.h1 
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
              className={styles.name}>NABIL</motion.h1>
            <motion.h1 
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
              className={styles.name}>AHMED</motion.h1>
        </div>
        <div ref={container}>
          <motion.div initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: .8 }}
            transition={{
                duration: 0.4,
                scale: { type: "spring", visualDuration: 0.4, bounce: 0.5 },
            }}  >
          <Image
            src={clickedPhoto ? nabil_image2 : nabil_image}
            alt="Nabil Ahmed"
            width={300}
            // height={200}
            className={styles.profileImage}
            onClick={handlePhotoClick}
          />
          {/* <Video /> */}
        </motion.div> 
        </div>
        
      </div>

      <div className={styles.heroContainer2}>
        <div>
        <motion.button
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
          className={styles.introLink} onClick={() => copylink("nabil.ahmednsu@gmail.com")}>
            nabil.ahmednsu@gmail.com <Copy className={styles.linkIcon} />
        </motion.button>
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
          className={styles.socialIconsContainer}>
        <FaGithub
          className={styles.socialIcon}
          color='#17191aff'
          size={'5rem'}
          onClick={() => window.open("https://github.com/Nabil-Ahmed-Sheikh")}
        />
        <FaLinkedin
          className={styles.socialIcon}
          color='#0072b1'
          size={'5rem'}
          onClick={() => window.open("https://www.linkedin.com/in/nabil-ahmed11/")}
        />  
        </motion.div>
      </div>


        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
          className={styles.introContainer}>
            <p className={styles.intro}>{"Hello, you can check out what I'm working on. I try my best to create things with passion and creativity."}<span style={{ color: 'red' }}>❤</span></p>        
        </motion.div>
      </div>
    </div>
  )
}

export default HeroSection
