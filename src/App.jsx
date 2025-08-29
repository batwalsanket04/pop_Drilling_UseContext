 import React from 'react'
 
import A from './A'
 
 const App = (props) => {

  const {name,email}=props;

   return (
     <div>

      <h1>Parent Componant-App</h1>
       


       <A name={name} email={email} />
     </div>
   )
 }
 
 export default App
       