'use client';
import React from 'react'
import styles from './aboutSection.module.css'
import data from '../../data/data.json'
import Image from 'next/image'
import profilePicture from '../../../public/nabil_dino.jpeg'

import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin();

const AboutSection = () => {

    useGSAP(() => {
    gsap.fromTo(`.${styles.profilePicture}`,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1 }
    );
    }, {});

  return (
    <div>
      <div className={styles.aboutSection}>
        <div className={styles.aboutHeader}>
            <h2>about.</h2>
            <button className={styles.downloadButton}>
                Download Resume
            </button>
        </div>
        <div className={styles.aboutContent}>
            <h1 className={styles.name}>{data.aboutMeDescription1}</h1>
            <div className={styles.profileContainer}>
                <Image src={profilePicture} 
                    alt="Profile" 
                    className={styles.profilePicture} 
                />
                <p>{data.aboutMeDescription2}</p>
            </div>
        </div>
        
      </div>   
    </div>
  )
}

export default AboutSection
