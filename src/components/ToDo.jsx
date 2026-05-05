function ListElement({todo, date}) {
  return <li>
    {todo} - {date} 
  </li>;
};

function Todo({data}){
    console.log(Array.isArray(data));
    const TEST = data;
    return (
        <article>
            <ul>
                {TEST.map((element,index)=>{
                    return(
                        <ListElement 
                        todo={element.todo}
                        date={element.date}
                        />  
                    )
                })}
            </ul>
        </article>
    )
};

export default Todo;