function Product() {
  const [products, setProducts] = React.useState([]);
  const [activePost, setActivePost] = React.useState(null); // post đang mở
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    setTimeout(() => {
      fetch("https://jsonplaceholder.typicode.com/posts?_limit=12")
        .then((res) => res.json())
        .then((products) => setProducts(products))
        .finally(() => {
          setLoading(false);
        });
    }, 3000);
  }, []);

  return (
    <>
      {loading ? <div className="loading"> </div> : null}

      {products.map((product) => (
        <article className="post" key={product.id}>
          <h2 className="id">{product.id}</h2>
          <h1 className="title">{product.title}</h1>
          <div className="content">{product.body}</div>
          <button
            className="detail"
            type="button"
            onClick={() => setActivePost(product)}
          >
            Xem chi tiết
          </button>
        </article>
      ))}
      {/* MODAL */}
      {activePost && (
        <div
          className="modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby={`post-title-${activePost.id}`}
        >
          <div className="modal__overlay" onClick={() => setActivePost(null)} />
          <div className="modal__content" role="document">
            <button
              className="modal__close"
              type="button"
              aria-label="Đóng"
              onClick={() => setActivePost(null)}
            >
              ✕
            </button>
            <h2 id={`post-title-${activePost.id}`} className="modal__title">
              {activePost.title}
            </h2>
            <div className="modal__body">
              <p className="modal__id">ID: {activePost.id}</p>
              <p>{activePost.body}</p>
            </div>
            <div className="modal__footer">
              <button
                className="btn"
                type="button"
                onClick={() => setActivePost(null)}
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Về Trang Chủ */}
      <div className="back-to-home">
        <a href="../index.html">
          <h1>Về Trang Chủ</h1>
        </a>
      </div>
    </>
  );
}

const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(<Product />);
