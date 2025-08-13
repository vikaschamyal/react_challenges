import React, { useState } from 'react';

const Counter = () => {
    const[count , setcount] = useState(0);


    return (
        <div className='bg-sky-100 '>
            <p className='text-purple-600 font-medium font-sans'> Counter - {count}</p>
            <button  onClick={() => setcount(count + 1) } className='bg-blue-500  shadow-xl/20 p-3 rounded-md m-2 hover:bg-purple-600' > Increment </button>
            
            <button onClick={ () => setcount(count - 1) } className= 'bg-blue-500 shadow-xl/20 p-3 rounded-md m-2 hover:bg-purple-600'> Decrement </button>
            
            <button onClick={ () => setcount(0)}  className='bg-blue-500 shadow-xl/20 mg-4 p-3 rounded-md m-2 hover:bg-red-600'> Reset </button>    
        </div>
    );
}

export default Counter;
