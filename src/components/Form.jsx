function Form({onSubmit}){
    function handleChange(event){
        console.log(event.target.value)
    }

    return <form onSubmit={onSubmit}>
        <input type="text" placeholder="La Todo" onChange={event => handleChange(event)}/>
        <input type="text" placeholder="La Date" onChange={event => handleChange(event)}/>
        <input type="submit" />
    </form>
}

export default Form

// function Form({onSubmit}) {
//     function handleChange(e) {
//         return(
//             console.log(e.target.value)
//         )
//     };

//     return(
//         <form onSubmit={onSubmit} >
//             <li>
//                 <input 
//                     onChange={(e)=>handleChange(e)} 
//                     name="todoform" 
//                     type="text" 
//                     placeholder="La ToDo" 
//                 />
//                 <input 
//                     onChange={(e)=>handleChange(e)} 
//                     name="dateform" 
//                     type="text" 
//                     placeholder="La Date" 
//                 /> 
//                 <input  
//                     type="submit" 
//                     name="soumettre"
//                 />           
//             </li>
//         </form>
//     );
// };

// export default Form