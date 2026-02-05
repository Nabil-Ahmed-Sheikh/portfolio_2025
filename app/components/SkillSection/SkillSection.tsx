import styles from './skillSection.module.css'
import data from '../../data/data.json'

const SkillSection = () => {
  return (
    <div className={styles.skillsSection}>
            <h3>skills.</h3>
            <div className={styles.skillCategories}>
            {data.skills.map((skill, index) => (
                <div key={index} className={styles.skillItem}>
                    <h4 className={styles.skillTitle}>{skill.name}</h4>
                    <div>
                        {skill.details.map((detail, detailIndex) => (
                            <p key={detailIndex}>{detail}</p>
                        ))}
                    </div>
                    
                </div>
            ))}
            </div>
        </div>
  )
}

export default SkillSection
