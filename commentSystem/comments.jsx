function Comments() {
  const [comments, setComments] = React.useState([]);
  const [form, setForm] = React.useState({ name: "", email: "", body: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = fd.get("name")?.toString() || "";
    const email = fd.get("email")?.toString() || "";
    const body = fd.get("body")?.toString() || "";

    setComments((prev) => [{ id: Date.now(), name, email, body }, ...prev]);
    e.currentTarget.reset(); // xóa nội dung form
  };
  React.useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/comments?postId=1")
      .then((res) => res.json())
      .then((comments) => setComments(comments));
  }, []);

  return (
    <>
      {/* Về Trang Chủ */}
      <div className="back-to-home">
        <a href="../index.html">
          <h1>Về Trang Chủ</h1>
        </a>
      </div>
      {/* Form thêm comment */}
      <form className="comment-form" onSubmit={handleSubmit}>
        <div className="row">
          <div>
            <label htmlFor="c-name">Tên</label>
            <input id="c-name" name="name" placeholder="Nhập tên…" />
          </div>
          <div>
            <label htmlFor="c-email">Email</label>
            <input id="c-email" name="email" placeholder="email@domain.com" />
          </div>
        </div>

        <div className="row full">
          <label htmlFor="c-body">Nội dung</label>
          <textarea id="c-body" name="body" placeholder="Viết bình luận…" />
        </div>

        <div className="actions">
          <button type="submit" className="btn btn--primary">
            Thêm bình luận
          </button>
        </div>
      </form>
      {comments.map((comment) => (
        <article className="comment" key={comment.id}>
          <div className="avatar">
            <img
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                comment.name || ""
              )}&background=random`}
              alt={comment.name || "avatar"}
            />
          </div>

          <p className="name">{comment.name}</p>
          <p className="email">{comment.email}</p>
          <p className="content">{comment.body}</p>
          <span className="time">
            {Math.floor(Math.random() * 10) + 1} giờ trước
          </span>
        </article>
      ))}
    </>
  );
}

const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(<Comments />);
