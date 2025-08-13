import React, { useEffect ,useState} from 'react';

const Fetchdata = () => {
    const[user , setuser] = useState([]);

    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/users')
        .then(res => res.json())
        .then(data => setuser(data))
        .catch(err => console.log(err))

    },[])

    return (
        <div>
            <ul>
                {user.map((usr)=>(
                    <li key={usr.id}>
                        {usr.name}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Fetchdata;
