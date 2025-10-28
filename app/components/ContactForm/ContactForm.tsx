'use client'
import { useState } from 'react'
import styles from './contactForm.module.css'
import {collection, addDoc} from "firebase/firestore";
import { db } from '../../utils/firebase';

const ContactForm = () => {
    const [formData, setFormData] = useState({
        name: 'John Doe',
        email: 'fake@example.com',
        message: 'Hello, this is a test message.'
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({ ...prevData, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        console.log("Submitting form data:", {...formData, createdAt: new Date()});
        e.preventDefault();
        try {
            const docRef = await addDoc(collection(db, "contacts"), {...formData, createdAt: new Date()});
            console.log("Document written with ID: ", docRef.id);
        } catch (e) {
            console.error("Error adding document: ", e);
        }
    };

  return (
    <div className={styles.formContainer}>
      <h2>Contact Me</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Name:</label>
          <input className={styles.inputField} type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />
        </div>
        <div>
          <label htmlFor="email">Email:</label>
          <input className={styles.inputField} type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
        </div>
        <div>
          <label htmlFor="message">Message:</label>
          <textarea className={styles.inputField} id="message" name="message" value={formData.message} onChange={handleChange} required></textarea>
        </div>
        <button className={styles.submitButton} type="submit">Send</button>
      </form>
    </div>
  )
}

export default ContactForm
