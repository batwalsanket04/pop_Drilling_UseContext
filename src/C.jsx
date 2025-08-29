import React from 'react'
import { useContext } from 'react'
import { userId, UserSkill } from './Contextdata';


const C = (props) => {
  const userid=useContext(userId)
  const userskill=useContext(UserSkill);

   // const {name,email}=props;
  return (
    <div>
        <h1>C componant
          <mark>{userId
            }and {UserSkill}</mark>  </h1>
          
        

      
    </div>
  )
}

export default C
