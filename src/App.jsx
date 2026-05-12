import './App.css'
import Form from './components/Form'
import { useState } from 'react'

const TODOS = [
  {
    todo :"Mettre à jour le cours REACT v19",
    date :"01-06-2026",
    heure : 6,
    categorie : "okay",
    checked : true
  },
   {
    todo :"Trouver une Alternance pour le DEV CDA",
    date :"01-07-2026",
    heure : 19,
    categorie : "bien",
    checked : true
  },
   {
    todo :"Conquérir le Monde",
    date :"01-01-2027",
    heure : 14,
    categorie : "difficile",
    checked : false
  }
]

//------------------COMPOSANT ToDo----------------------------
function ToDo({todo}){
//---------------------------------------------

const [heure, setHeure]=useState(todo.heure)

  function handleClick(){
    onClick(todo.todo)
  }

  function handleClickMinus(event){
    // event.stopPropagation()

      if (heure > 0) {
      setHeure(heure-1)
      }
  }

  function handleClickPlus(event){
    // event.stopPropagation()

      if (heure < 100) {
      setHeure(heure+1)
      }
  }

  if(todo.checked){
    return <li className='green' onClick={handleClick}><input type='checkbox' defaultChecked/>{todo.todo} - {todo.date} - {heure} - 
    <button onClick={handleClickMinus}>-</button>
    <button onClick={handleClickPlus}>+</button> </li>
  }
  return <li className='orange' onClick={() => handleClick()}>{todo.todo} - {todo.date} - {heure} -
  <button onClick={handleClickMinus}>-</button>
  <button onClick={handleClickPlus}>+</button> </li>
}

function ToDoTernaire({todo}){
  return todo.checked ? <li className='green'><input type='checkbox' defaultChecked/>{todo.todo} - {todo.date} - {heure} </li> :  <li className='orange'>{todo.todo} - {todo.date} - {heure} -
  <button onClick={handleClickMinus}>-</button>
  <button onClick={handleClickPlus}>+</button> </li>;
}

function ToDoAnd({todo}){
  return <li>{todo.checked && <input type='checkbox' defaultChecked/>}{todo.todo} - {todo.date} - {heure} -
  <button onClick={handleClickMinus}>-</button>
  <button onClick={handleClickPlus}>+</button> </li>
}


//----------------COMPOSANT APPP------------------------------
function App() {
//----------------------------------------------------------
  const [okay, setOkay]=useState(true);
  const [bien, setBien]=useState(true);
  const [difficile, setDifficile]=useState(true);

//------------------FILTERS--------------------------
const TODOLIST = TODOS.filter((element) => {
  if (
    (element.categorie === "okay" && !okay) ||
    (element.categorie === "bien" && !bien) ||
    (element.categorie === "difficile" && !difficile)
  ) {
    return false;
  }
  return true;
});

  const DATE = new Date()
  const TAB_TODOS = TODOS.map((todo,index)=>{
    return <ToDo todo={todo.todo} date={todo.date} heure={todo.heure} key={index}/>
  })

  function handleSubmit(event){
    event.preventDefault();
    const INPUTS = document.querySelectorAll("input[type=text]")
    INPUTS.forEach(element => console.log(element.value))
  }

  return (
    <>
      <h1>My Todo List</h1>
      <h2>{DATE.toLocaleString()}</h2>
      <ul>
        {TODOLIST.map((todo,index)=>{
          return <ToDo todo={todo} key={index}/>
        })}
      </ul>
      <section>
        <input
          type="checkbox"
          name="okay"
          checked={okay}
          onChange={() => setOkay(!okay)}
        />

        <input
          type="checkbox"
          name="bien"
          checked={bien}
          onChange={() => setBien(!bien)}
        />

        <input
          type="checkbox"
          name="difficile"
          checked={difficile}
          onChange={() => setDifficile(!difficile)}
        />
      </section>
      <Form onSubmit={event => handleSubmit(event)}/>
    </>
  )
}

export default App