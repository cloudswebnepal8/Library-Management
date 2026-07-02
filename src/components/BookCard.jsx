function BookCard({ book }) {
  return (
    <div className="book-card">
      <h2>{book.title}</h2>

      <p>
        <strong>Author:</strong> {book.author}
      </p>

      <p>
        <strong>Language:</strong> {book.language}
      </p>

      <p>
        <strong>Status:</strong> {book.status}
      </p>

      <button className="delete-btn">
        Delete
      </button>
    </div>
  );
}

export default BookCard;