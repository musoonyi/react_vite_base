import React, { useState } from 'react'
import ClassCard from '../components/ClassCard'

const classDate=[

  {
    id:1,
    title:'Html/CSS',
    category:'퍼블리싱',
    desc:'웹페이지 구조와 스타일을 배웁니다.',
  },
  {
    id:2,
    title:'javaScript',
    category:'프론트앤드',
    desc:'동적인 웹페이지를 만듭니다.',
  },
  {
    id:3,
    title:'React',
    category:'프론트앤드',
    desc:'컴퍼넌트 기본의 UI를 재사용해서 만듭니다.',
  },
  {
    id:4,
    title:'Photoshop',
    category:'디자인',
    desc:'이미지편집과 배너제작을 배웁니다.',
  },
  {
    id:5,
    title:'Html/CSS',
    category:'퍼블리싱',
    desc:'웹페이지 구조와 스타일을 배웁니다.',
  },
  {
    id:6,
    title:'javaScript',
    category:'프론트앤드',
    desc:'동적인 웹페이지를 만듭니다.',
  },
  {
    id:7,
    title:'React',
    category:'프론트앤드',
    desc:'컴퍼넌트 기본의 UI를 재사용해서 만듭니다.',
  },
  {
    id:8,
    title:'Photoshop',
    category:'디자인',
    desc:'이미지편집과 배너제작을 배웁니다.',
  },
   
]


const ClassPage = () => {

  const [selectedCategory,setSelectedCategory] = useState('전체')
  const [selectTitle,setselectTitle] = useState("")

  const filterDate = 
        selectedCategory === '전체'
        ? classDate
        : classDate.filter(item=>item.category === selectedCategory)
        //.filter():조건에 맞는 item 만 찾아서 fillterDate저장하세요 1개든 2개든
  return (
    <section className='page'>
      <div className="inner">
        <h2 className='class_h2'>강의 목록</h2>
        <p className='class_p'>카테고리 버튼을 클릭하여 강의를 필터링 하세요.</p>
        <div className="btn_group">
          <button onClick={()=>setSelectedCategory('전체')}>전체</button>
          <button onClick={()=>setSelectedCategory('퍼블리싱')}>퍼블리싱</button>
          <button onClick={()=>setSelectedCategory('프론트앤드')}>프론트앤드</button>
          <button onClick={()=>setSelectedCategory('디자인')}>디자인</button>
        </div>
        <p className='selected_text'>선택한 카테고리: {selectedCategory}</p>
        <ul className='grid_2'>
          {
            filterDate.map(item=>(
              <li key={item.id} className='hero'>
                <ClassCard item={item} onSelect={setselectTitle} />
              </li>
            ))
          }
        </ul>

        <section className='select_box'>
          <h3>선택한 강의</h3>
          <p>{selectTitle?`${selectTitle}강의를 선택하셨습니다`:"아직 선택한 강의가 없습니다."}</p>
        </section>
      </div>
    </section>
  )
}

export default ClassPage
