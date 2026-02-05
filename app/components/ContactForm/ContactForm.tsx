'use client'
import React, { useState } from 'react'
import styles from './contactForm.module.css'
import {collection, addDoc} from "firebase/firestore";
import { db } from '../../utils/firebase';

console.log(db)

interface ContactFormData {
    name: string;
    email: string;
    message: string;
}

const ContactForm = () => {
    const [formData, setFormData] = useState<ContactFormData>({
        name: 'John Doe',
        email: 'fake@example.com',
        message: 'Hello, this is a test message.'
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        const key = name as keyof ContactFormData;
        setFormData((prevData) => ({ ...prevData, [key]: value }));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log("Submitting form data:", {...formData, createdAt: new Date()});
        try {
            const docRef = await addDoc(collection(db, "contacts"), {...formData, createdAt: new Date()});
            console.log("Document written with ID: ", docRef.id);
        } catch (err) {
            console.error("Error adding document: ", err);
        }
    };

  return (
    <div className={styles.formContainer}>
      <h2>Contact Me</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label className={styles.label} htmlFor="name">Name:</label>
          <input className={styles.inputField} type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />
        </div>
        <div>
          <label className={styles.label} htmlFor="email">Email:</label>
          <input className={styles.inputField} type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
        </div>
        <div>
          <label className={styles.label} htmlFor="message">Message:</label>
          <textarea className={styles.inputField} id="message" name="message" value={formData.message} onChange={handleChange} required></textarea>
        </div>
        <button className={styles.submitButton} type="submit">Send</button>
      </form>
    </div>
  )
}

export default ContactForm
