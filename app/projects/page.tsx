"use client"
import React from 'react'
import { useRouter } from "next/navigation";

import project from '../data/project.json'

const page = () => {

  const router = useRouter()

  return (
    <div>
      {project.projects.map((proj) => (
        <div key={proj.id}>
          <h2>{proj.title}</h2>
          <p>{proj.description}</p>
          <img src={proj.image} alt={proj.title} onClick={() => router.push(`/projects/${proj.id}`)} />
          {proj.link && (
            <a href={proj.link} target="_blank" rel="noopener noreferrer">
              Link
            </a>
          )}
          <div className="technologies">
            {proj.technologies.map((tech, index) => (
              <span key={index}>{tech}</span>
            ))}
          </div>
        </div>
      ))}

    </div>
  )
}

export default page
