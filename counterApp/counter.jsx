function CounterPage() {
  const [value, setValue] = React.useState(0);

  return (
    <>
      <div className="container">
        <div className="counter-session">
          <h1
            style={{ color: value > 0 ? "green" : value < 0 ? "red" : "gray" }}
          >
            {value}
          </h1>
          <span>
            {value > 0 ? "Số Dương" : value < 0 ? "Số Âm" : "Bằng không"}
          </span>
        </div>
        <div className="control-button">
          <button
            className="negative"
            onClick={() => {
              setValue(value - 1);
            }}
          >
            Giảm đi 1
          </button>
          <button
            className="zero"
            onClick={() => {
              setValue(0);
            }}
          >
            Về số 0
          </button>
          <button
            className="positive"
            onClick={() => {
              setValue(value + 1);
            }}
          >
            Tăng lên 1
          </button>
        </div>
        <div className="back-to-home">
          <a href="../index.html">
            <h1>Về Trang Chủ</h1>
          </a>
        </div>
      </div>
      <div></div>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<CounterPage />);
