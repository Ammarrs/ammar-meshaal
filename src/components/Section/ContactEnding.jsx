import React from 'react'
import SectionHeading from '../Title/SectionHeading'
import { SectionTitle } from '../Title/SectionTitle'


const ContactEnding = () => {
  return (
    <div className='py-10 flex flex-col gap-10'>
      <SectionTitle>GREAT WORK IS A CONVERSATION.</SectionTitle>
      <div className='flex justify-around'>
        <SectionHeading>Let’s start one.</SectionHeading>
        <div className='flex flex-col gap-2 text-secondary text-lg'>
          <span>Ammar Meshaal</span>
          <span>Freelancer & Software Developer</span>
        </div>
      </div>
    </div>
  )
}

export default ContactEnding