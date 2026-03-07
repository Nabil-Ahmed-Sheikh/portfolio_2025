import React from 'react'
import styles from './page.module.css'

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; // In Next.js 15+, params is a Promise
  
  return (
    <div className={styles.projectContainer}>
      <h1>Project: {slug}</h1>
      {/* You can fetch and display project details based on the slug here */}
    </div>
  ) 
}
