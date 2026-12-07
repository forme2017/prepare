import {useState} from 'react'

export default function Counter() {

    const [count, setCount] = useState(0)

  
    const [value, setCount1] = useState(0)

   
    return (
        <div>


            <p>숫자: {count}</p>
            <button onClick={()=> setCount(count + 1)}>+1</button>
          

           
            <button onClick={()=> setCount(count * 2)}>x2</button>

             
            <button onClick={()=> setCount(count - 1)}>-1</button>
            
            <button onClick={()=> setCount(0)}>숫자 초기화</button>

            <input id="abc" type="number" onChange={function(e) {
                setValue(e.target.value)
                }}/>
            <button onClick={()=> {
                setCount(count+Number(value))
                if (value=='') {
                    alert('입력')
                    return
                }
            }}>입력한 거 +</button>
        </div>
    )
}
