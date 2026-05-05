import './App.css'
import Todo from './components/ToDo';

const TODOS = [
  {
    todo: "travailler",
    date: "2026-05-06"
  },
  {
    todo: "se laisser vivre",
    date: "2026-05-07"
  },
  {
    todo: "tâcher de mourir dignement",
    date: "2026-05-08"
  }
];

function App({data}){
  return(
    <Todo data={TODOS} />
  )
};

export default App;
