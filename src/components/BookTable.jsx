

function BookTable({ books, onDelete, onEdit }) {
  return (
    <div className="table-container">
      <h2 className="table-title">Recent Books</h2>

      {books.length === 0 ? (
        <div className="empty-state">
          <h2>No Books Found</h2>
          <p>Add your first book to get started.</p>
        </div>
      ) : (
        <table className="book-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Language</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {books.map((book) => (
              <tr key={book.id}>
                <td>{book.title}</td>

                <td>{book.author}</td>

                <td>{book.language}</td>

                <td>
                  <span
                    className={
                      book.status === "AVAILABLE"
                        ? "status-available"
                        : "status-issued"
                    }
                  >
                    {book.status}
                  </span>
                </td>

                <td>
                  <div className="action-buttons">
                    <button
                      className="delete-btn"
                      onClick={() => onDelete(book.id)}
                    >
                      Delete
                    </button>

                    <button
                      className="edit-btn"
                      onClick={() => onEdit(book)}
                    >
                      Edit
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default BookTable;