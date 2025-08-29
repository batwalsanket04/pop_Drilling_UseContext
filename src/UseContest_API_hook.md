# IQ- how to create Context?


# props Drilling/componant chainning -problem
-process of passing data from parent to nasted child.without westing time and loss memory.

-complex coding
-memory westage.
-time complexity
-its downs the performance of application.

# solution

 1.ContextAPI-(smalll  scale)
 2.UseConmtext_Hook(smalll scale)
 3.stateManagement library-Redux(for large scale)
 4.renderprops


# Create ContextAPI (stored in this which we want pass)

4 Steps

1.import create context Fuction from react 

Ex.import {CreateContext} from react

2.define context variable and call createContext


//create it globally outside the function/on the function.

ex.const userId=CreateContext()
   const userSkill=createContext()


3.pass data/value inside into context variable through provider and value property.
-pass data to consumer through provider property.

-userid userSkill - is a Variable
-provider-must be use.
-value(property) -must be use 

<UserId.provider value={1234}>

   <userskill.provider value={'react.js'}>

   //Consumer
   import consumer in the body of that data bodyy

   # SYntax

   <>
   <>
     import here

     <Componant/>
   
   </>
   </>

   export {userId,userSkill}



</Userid.provider>




4.export create context to reused.

ex.export{useId,UserSkill}


# Use Context

4 steps

1.import {useContext} from "react"

2.import created context whixh you cretae
-import {userId,userSkill} from "./contextdata"


3.use inside thwe fucntion like hooks

const userid=userContext("Userid")
const userskill=userContext("Userskill")










# Scenario

App -parent to main componant.

-app.jsx  -A-B-C-D


 




