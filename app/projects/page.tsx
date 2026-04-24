"use client"
import React from 'react'
import { useRouter } from "next/navigation"
import Image from "next/image"
import project from '../data/project.json'
import styles from './projects.module.css'

const ProjectsPage = () => {
  const router = useRouter()

  return (
    <div className={styles.projectsPage}>
      <h1>Projects</h1>
      <div className={styles.projectsGrid}>
        {project.projects.map((proj) => (
          <div
            key={proj.id}
            className={styles.projectCard}
            onClick={() => router.push(`/projects/${proj.id}`)}
          >
            <Image
              src={proj.image}
              alt={proj.title}
              width={640}
              height={200}
              className={styles.projectImage}
            />
            <div className={styles.projectBody}>
              <h2 className={styles.projectTitle}>{proj.title}</h2>
              <p className={styles.projectDescription}>{proj.description}</p>
              <div className={styles.techList}>
                {proj.technologies.map((tech, index) => (
                  <span key={index} className={styles.techTag}>{tech}</span>
                ))}
              </div>
            </div>
            <div className={styles.projectFooter}>
              <button className={styles.viewDetailsBtn}>View Details →</button>
              {proj.link && (
                <a
                  href={proj.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.externalLink}
                  onClick={(e) => e.stopPropagation()}
                >
                  Live Link ↗
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProjectsPage
