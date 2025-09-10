let uniqId = 0;

function TodoApp() {
  const [inputValue, setInputValue] = React.useState("");
  const [todos, setTodos] = React.useState([]);

  const handleInputChange = (e) => {
    setInputValue(e.target.value); // Lấy giá trị từ input
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };
  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };
  const handleSubmit = (e) => {
    e.preventDefault(); // Ngăn trang reload khi submit form
    if (inputValue.trim()) {
      setTodos([
        ...todos,
        { id: ++uniqId, text: inputValue, completed: false },
      ]);
      setInputValue(""); // Reset input sau khi thêm
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          value={inputValue}
          onChange={handleInputChange}
          placeholder="Nhập task mới..."
        />
        <button type="submit">Thêm</button>
      </form>
      <div className="app">
        <div className="container">
          {todos.map((todo) => {
            return (
              <div
                className={`content-wrapper ${
                  todo.completed ? "completed" : ""
                }`}
                key={todo.id}
              >
                <div className="task-content">{todo.text}</div>
                <div className="action">
                  <button
                    className="delete"
                    onClick={() => {
                      deleteTodo(todo.id);
                    }}
                  >
                    Xoá
                  </button>
                  <input type="checkbox" onChange={() => toggleTodo(todo.id)} />
                </div>
              </div>
            );
          })}
        </div>

        <div className="statistics">
          {todos.length === 0 ? (
            <h1>Chưa có task nào. Hãy thêm task đầu tiên!</h1>
          ) : (
            <div className="stat-card">
              <h2 className="total">Tổng: {todos.length}</h2>
              <h2 className="completed">
                Đã hoàn thành: {todos.filter((t) => t.completed).length}
              </h2>
              <h2 className="remain">
                Còn lại:{" "}
                {todos.length - todos.filter((t) => t.completed).length}
              </h2>{" "}
            </div>
          )}
        </div>
      </div>
      <div className="back-to-home">
        <a href="../index.html">
          <h1>Về Trang Chủ</h1>
        </a>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(<TodoApp />);
