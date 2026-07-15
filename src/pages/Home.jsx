import React from 'react'
import MainText from '../components/MainText'
import InfoCard from '../components/InfoCard'
import Counter from '../components/Counter'
import Notice from '../components/Notice'


const Home = () => {
  return (
    <section className='page'>
      <div className="inner">
        <MainText title='react실습프로젝트' desc='라우터, state, 컴포넌트를 함께 연습할 수 있는 예제 웹페이지 입니다.'/>
        <MainText title='2차 포트폴리오' desc='내가 너무 열심히 자랑을 해서 좋은 작품을 보여 줘야 할 것 같습니다.'/>
        <MainText title='나는 리액트중' desc='잠이 모자르나 안모자르나 피고네다'/>
      
        <section className='flex_3'>
          <InfoCard title="Router" desc="페이지를 이동할 수 있게 통신을 구현해 주는 연습을 합니다"/>
          <InfoCard title="State" desc="화면이 바뀌는 값을 가지고 있는 것을 연습합니다"/>
          <InfoCard title="Components" desc="재사용을 가능하게 해주는 UI를 만듭니다"/>
        </section>
        
        <section className='section_box'>
          <Counter />
        </section>

        <section className='notice_box'>
          <Notice title='오늘의 공지사항' desc='이 페이지는 여러 컴퍼넌트를 조립해서 만든 예제입니다.' />
          <Notice title='어제의 공지사항' desc='2차 포트폴리오를 얼렁얼렁 해서 보여주세요. 기대하고 있습니다.' />
        </section>
      </div>
    </section>
  )
}

export default Home
