import React from 'react'

const Notice = ({title,desc}) => {
  return (
    <section className='notice hero'>
        <h3>{title}</h3>
        <p>{desc}</p>
    </section>
  )
}

export default Notice
