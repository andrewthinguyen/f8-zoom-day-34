function User() {
  const [user, setUser] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    setTimeout(() => {
      fetch("https://jsonplaceholder.typicode.com/users/1")
        .then((res) => res.json())
        .then((user) => setUser(user))
        .finally(() => {
          setLoading(false);
        });
    }, 3000);
  }, []);
  return (
    <div>
      {loading ? <div className="loading"> </div> : null}
      <article className="card" aria-labelledby="user-name">
        <div className="avatar">
          <img src="./avatar.jpg" alt="" />
        </div>
        <header className="card__header">
          <h1 id="user-name" className="name">
            {user.name}
          </h1>
          <p className="username">@{user.username}</p>
        </header>
        <div className="card__content">
          <p className="email">{user.email}</p>
          <p className="phone">{user.phone}</p>
          <p className="website">{user.website}</p>
          <p className="address">
            {user.address?.street}, {user.address?.city}
          </p>
        </div>
      </article>
      <div className="back-to-home">
        <a href="../index.html">
          <h1>Về Trang Chủ</h1>
        </a>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(<User />);
