import {useState} from 'react';

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [todoInput, setTodoInput] = useState('');
  const [error, setError] = useState('');
  const [completedTodos, setCompletedTodos] = useState([]);
  const [filterType, setFilterType] = useState('all');

  const changeHandler = (e) => {
    if (e.target.value.trim() === '') {
      setTodoInput('');
      setError('Todo cannot be empty');
    } else {
      setTodoInput(e.target.value);
    }
    
  }
  const submitHandler = () => {
    if (todoInput.trim() === '') {
      setError('Todo cannot be empty');
      return;
    } else {
      const isDuplicate = todos.some(todo => todo.name === todoInput.trim());
      if (isDuplicate) {
       setError('Todo already exists');
       return;
      } else {
        setTodos([...todos, {id: Date.now(), name: todoInput.trim(), status: "pending"} ]);
        setTodoInput('');
        setError('');
      }
    }
  }
  const todoDelete = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  }
  const todoUpdate = (id) => {
    const updatedTodo = prompt("Update todo:", todos.find(todo => todo.id === id).name);
    if (updatedTodo !== null && updatedTodo.trim() !== '') {
      setTodos(todos.map(todo => todo.id === id ? {...todo, name: updatedTodo.trim()} : todo))
    }
  }
  const checkboxHandler = (e, id) => {
    if (e.target.checked) {
      setCompletedTodos([...completedTodos, id]);
      setTodos(todos.map(todo => todo.id === id ? {...todo, status: "completed"}: todo))
    } else {
      setCompletedTodos(completedTodos.filter(todoId => todoId !== id));
      setTodos(todos.map(todo => todo.id === id ? {...todo, status: "pending"} : todo))
    }
  }
  console.log(completedTodos);
  const filteredTodos = todos.filter(todo => filterType === "all" || todo.status === filterType)
  return (
    <div>
      <h1>Todo List</h1>
      <div className="todoAction">
        <div className="todoInput">
          <input type="text" placeholder="Add new todo... " 
          onChange={changeHandler}
          value={todoInput}
        />
        </div>
        <div className="todoError">
          {error && <p>{error}</p>}
        </div>
        <div className="todoSubmit">
          <button onClick={submitHandler}>Add Todo</button>
        </div>
      </div>
      <div className="todolist">
        <div>Filter By:
          <button onClick={() => setFilterType('all')}>All </button>
          <button onClick={() => setFilterType('pending')}>Pending </button>
          <button onClick={() => setFilterType('completed')}>Completed </button>
        </div>
        {filteredTodos.length > 0 && filteredTodos.map(todo => {
          return (
            <>
              <div key={todo.id}>
                <div className="todoname">
                  <input type="checkbox" 
                  onChange={(e) => checkboxHandler(e, todo.id)} 
                  checked={completedTodos.includes(todo.id)}
                  />
                  <span style={{ textDecoration: completedTodos.includes(todo.id) ? 'line-through' : 'none' }}>
                    {todo.name}
                  </span>
                  <button onClick={() => todoDelete(todo.id)}>Delete</button>
                  <button onClick={() => todoUpdate(todo.id)}>Update</button>
                  <span>{todo.status}</span>
                </div>
              </div>
            </>
          )
        })}
      </div>
    </div>
  );
}
export default TodoList;
