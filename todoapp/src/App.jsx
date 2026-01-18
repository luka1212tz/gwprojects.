function App() {

  function toggleTheme() {
    document.body.classList.toggle("light");
    
  }

  function toggleDone(e) {
    e.currentTarget.classList.toggle("done");
  }

  function addTodo(e) {

    if (e.key !== "Enter") return

    
    let input = document.getElementById("todoInput");
    

    let todos = document.getElementById("todos");

    let todo = document.createElement("div");
    todo.className = "todo";
    todo.onclick = toggleDone;

    let circle = document.createElement("div");
    circle.className = "circle";

    let text = document.createElement("span");
    text.innerText = input.value;

    todo.appendChild(circle);
    todo.appendChild(text);
    todos.appendChild(todo);

    input.value = "";
  }

  return (
    <>
      <div className="header">
        <div className="top">
          <h1 className="txt1">TODO</h1>

          <button className="themeBtn" onClick={toggleTheme}></button>
        </div>
      </div>

      <div className="app">

        <div className="cnt">
          <input
            id="todoInput"
            className="input1"
            placeholder="Create a new todo..."
            onKeyDown={addTodo}
          />
        </div>

        <div className="list">
          <div id="todos"></div>
        </div>

        <div className="bottom">
          <span>5 items left</span>

          <div className="filters">
            <button>All</button>
            <button>Active</button>
            <button>Completed</button>
          </div>

          <button>Clear Completed</button>
        </div>

      </div>
    </>
  );
}

export default App;
