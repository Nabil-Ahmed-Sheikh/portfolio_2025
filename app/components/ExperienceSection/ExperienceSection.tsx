import React from 'react'
import styles from './experienceSection.module.css'
import data from '../../data/data.json'
import Timeline, { Experience } from '../Timeline/Timeline'

const ExperienceSection = () => {
    const experiences: Experience[] = data.experience;
  return (
    <div className={styles.experienceSection}>
            <h3>experience.</h3>
            <div className={styles.experienceContainer}>
            <Timeline experiences={experiences} />
                {/* {data.experience.map((exp, index) => (
                    <div key={index} className={styles.experienceItem}>
                        
                        <h4>{exp.company}</h4>
                        <p>{exp.role} | {exp.start_date} - {exp.end_date} | {exp.city} | {exp.province ? exp.province : exp.country} </p>
                        <ul>
                            {exp.description.map((resp, respIndex) => (
                                <li className={styles.experienceItemDescription} key={respIndex}>{resp}</li>
                            ))}
                        </ul>
                    </div>
                ))} */}
            </div>
            
        </div>
  )
}

export default ExperienceSection
