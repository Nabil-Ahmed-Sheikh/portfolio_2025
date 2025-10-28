import uCalgaryLogo from '../../../public/UC-vert-rgb.jpg'
import nsuLogo from '../../../public/north-south-university-seeklogo.png'
import worldGif from '../../../public/Red Network Globe.gif'
import styles from './educationSection.module.css'
import data from '../../data/data.json'
import Image from 'next/image'

const EducationSection = () => {
  return (
    <div className={styles.educationSection}>
            <h3>education.</h3>
            <div className={styles.educationContainer}>
                <div className={styles.educationList}>
                    {data.education.map((edu, index) => (
                    <div key={index} className={styles.educationItem}>
                        <Image src={edu.country == "Canada" ? uCalgaryLogo : nsuLogo} 
                            width={100}
                            height={100} 
                            alt="University of Calgary Logo" 
                            className={styles.universityLogo}
                        />
                        <div>
                            <h4>{edu.institution}</h4>
                            <p>{edu.degree}</p>
                            <p>{edu.city} | {edu.province ? edu.province : edu.country} | {edu.month} | {edu.year}</p>
                        </div>
                        
                    </div>
                ))}
                </div>
                <div className={styles.educationGifContainer}>
                    <Image src={ worldGif}  
                        alt="Education" 
                        className={styles.educationGif}
                    />
                </div>
                
            </div>
        </div>
  )
}

export default EducationSection
