import './App.css'
import Todo from './components/ToDo';

const TODOS = [
  {
    todo: "travailler",
    date: "2026-03-05",
    checked: true
  },
  {
    todo: "se laisser vivre",
    date: "2026-11-06",
    checked: true
  },
    {
    todo: "aimer",
    date: "2026-16-07",
    checked: false
  },
  {
    todo: "tâcher de mourir dignement",
    date: "2026-05-08",
    checked: false
  }
];

function App({data}){
  return(
    <Todo data={TODOS} />
  )
};

export default App;
