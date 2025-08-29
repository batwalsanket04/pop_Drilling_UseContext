import React from 'react'
// 1 import usecontext
import { useContext } from 'react'

//2 import context
import { userId,UserSkill } from './Contextdata';

const Consumer = () => {
    // 3 call hook and pass imported context data.inside use context hook.

    const userid=useContext(userId)
    const userskill=useContext(UserSkill)
  return (
    <div>
      <h1>Consumer data which needs the data</h1>
      <hr />
      <h1>Your User id <is:mark>{userId}</is:mark></h1>
      <h1>Your Skill Is: <mark>{UserSkill}</mark></h1>


    </div>
  )
}

export default Consumer
