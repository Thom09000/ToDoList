function ListElement({todo, date}) {
  return <li>
    {todo} - {date} 
  </li>;
};

function Todo({ data }) {
    return (
        <article>
            <ul>
                {data.map((todo, index) => (
                    todo.checked ? (
                        <li key={index} className="green">
                            <input type="checkbox" defaultChecked />
                            {todo.name} - {todo.date}
                        </li>
                    ) : (
                        <li key={index} className="orange">
                            {todo.name} - {todo.date}
                        </li>
                    )
                ))}
            </ul>
        </article>
    );
}

export default Todo;