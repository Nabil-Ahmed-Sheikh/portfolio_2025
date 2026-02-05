import React from 'react'
import ContactForm from '../components/ContactForm/ContactForm'
import VerticalButton from '../components/VerticalButton/VerticalButton'
const page = () => {
  return (
    <div className="contact-page">
      <ContactForm />
      <VerticalButton name="Home"/>
    </div>
  )
}

export default page

