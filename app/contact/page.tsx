"use client"
import React from 'react'
import ContactForm from '../components/ContactForm/ContactForm'
import VerticalButton from '../components/VerticalButton/VerticalButton'
import { useRouter } from "next/navigation";



const page = () => {

  const router = useRouter();

  const handleHomeClick = () => {
    router.push("/");
  };

  return (
    <div className="contact-page">
      <ContactForm />
      <VerticalButton onClick={handleHomeClick} name="Home"/>
    </div>
  )
}

export default page

