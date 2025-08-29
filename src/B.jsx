 import React from 'react'
import C from './C'
 
 const B = (props) => {
    const {name,email}=props;

   return (
     <div>
        <h1>Componant B  </h1>
       <C name={name} email={email}/>
     </div>
   )
 }
 
 export default B
 