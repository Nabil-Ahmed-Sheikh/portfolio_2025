import styles from './timeline.module.css';

export interface Experience {
    role: string;
    company: string;
    start_date: string;
    end_date: string;
    city: string;
    province: string;
    country: string;
    description: string[];
} 





const Timeline = ( {experiences}: {experiences: Experience[]} ) => {
  return (
    <div className={styles.timeline}>
        {experiences?.map((exp, index) => (
            <div key={index} className={styles.timelineItem}>
                <div className={styles.timelineContent}>
                    <p className={styles.timelineDate}>{exp.start_date} - {exp.end_date}</p>
                    <div className={index === experiences.length - 1 ? styles.timelineDotLast : styles.timelineDot}></div>
                    <div className={styles.timelineDetails}>
                        <h4 className={styles.timelineCompany}>{exp.company}</h4>
                        <p className={styles.timelineRole}>{exp.role} - <span className={styles.timelineLocation}>{exp.city}, {exp.province ? exp.province + ', ' : ''}{exp.country}</span></p>
                        <ul className={styles.timelineDescription}>
                            {exp.description.map((desc, i) => (
                                <li key={i} className={styles.timelineDescriptionItem}>{desc}</li>
                            ))}
                        </ul>
                    </div>
                </div>   
            </div>
        ))}
    </div>
  )
}

export default Timeline
