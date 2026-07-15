import React from 'react'

const ClassCard = ({item,onSelect}) => {
  return (
    <article className='card'>
        <h3>{item.title}</h3>
        <p className='category'>{item.category}</p>
        <p>{item.desc}</p>
        <button onClick={()=>onSelect(item.title)}>선택하기</button>
    </article>
  )
}

export default ClassCard
