"use client"
import React from 'react'
import ContactForm from '../components/ContactForm/ContactForm'
import VerticalButton from '../components/VerticalButton/VerticalButton'

const ContactPage = () => {
  return (
    <div>
      <ContactForm />
      <VerticalButton href="/" name="Home" />
    </div>
  )
}

export default ContactPage
