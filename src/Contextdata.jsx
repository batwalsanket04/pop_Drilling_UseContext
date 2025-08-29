import React from 'react'

// 1 create

import { createContext } from 'react'
import Consumer from './Consumer'
import C from './C'

// 2 define context variable and called create context function

const userId=createContext()
const UserSkill=createContext()

const Contextdata = () => {

  return (
    <div>
      <h2>Context API-Mechanism-provider (create Conetext )-ConsumerI(use context)</h2>
      <hr />

     {/* 3 pass data to consumer through provider property (provider provides context data to consumer ) and pass data through value  */}
      <userId.Provider value={1234}>
             <UserSkill.Provider value={"python fullstack"}>

              {/* consumer */}
              <Consumer/>
              <C/>

             </UserSkill.Provider>

      </userId.Provider>

    </div>
  )
}

export default Contextdata

// 4 step export
export{userId,UserSkill}