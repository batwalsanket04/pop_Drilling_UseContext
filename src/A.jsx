 import React from 'react'
import B from './B'
 
 
 const A = (props) => {

    const {name,email}=props;

    
    
   return (
     <div>
        <h1>A Componant  and </h1>
   
       <B name={name} email={email}/>
     </div>
   )
 }
 
 export default A
 