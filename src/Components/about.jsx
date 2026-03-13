import React from 'react'

function About() {
  return (
    <section className='px-6 py-20 bg-gray-50'>
      <div className='max-w-screen-xl mx-auto text-center'>
        <h2 className='mb-4 text-3xl font-bold text-gray-900'>About Us</h2>
        <p className='max-w-2xl mx-auto text-lg text-gray-500'>
          We are a passionate team of developers building modern web solutions. Our goal is to deliver high quality products that make a difference.
        </p>

        <div className='grid grid-cols-1 gap-8 mt-12 md:grid-cols-3'>
          {[
            { title: 'Our Mission', desc: 'To build fast and accessible web apps for everyone.' },
            { title: 'Our Vision', desc: 'A world where great software is available to all.' },
            { title: 'Our Values', desc: 'Quality, transparency, and continuous learning.' },
          ].map((item) => (
            <div key={item.title} className='p-6 bg-white shadow-sm rounded-xl'>
              <h3 className='mb-2 text-xl font-semibold text-orange-700'>{item.title}</h3>
              <p className='text-sm text-gray-500'>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About