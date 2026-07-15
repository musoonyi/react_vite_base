import React from 'react'

const InfoCard = ({title,desc}) => {
  return (
    <section className='hero'>
        <h3>{title}</h3>
        <p>{desc}</p>
    </section>
  )
}

export default InfoCard
