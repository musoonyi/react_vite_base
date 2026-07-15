import React, { useState } from 'react'

const Counter = () => {
    const [count,setCount] = useState(0);
  return (
    <div className='count'>
        <h3>이제부터 카운터를 해보자</h3>
        <p>현재 좋아요 카운터 수 : {count}</p>
        <div className="btn_group">
            <button onClick={()=>setCount(count+1)}>증가</button>
            <button onClick={()=>setCount(count-1)}>감소</button>
            <button onClick={()=>setCount(0)}>초기화</button>
        </div>
    </div>
  )
}

export default Counter
