import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getBooks, saveBooks } from "../utils/localStorage";

function BookForm() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [language, setLanguage] = useState("");
  const [status, setStatus] = useState("");

  const [errors, setErrors] = useState({});

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};

    if (!title.trim()) {
      newErrors.title = "Please Enter Valid Book Name...";
    }

    if (!author.trim()) {
      newErrors.author = "Please Enter Valid Author Name...";
    }

    if (!language) {
      newErrors.language = "Please Select a language...";
    }

    if (!status) {
      newErrors.status = "Please Enter Valid Status...";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      const books = getBooks();

const newBook = {
  id: Date.now(),
  title,
  author,
  language,
  status,
};

books.push(newBook);

saveBooks(books);

navigate("/books");
    }
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <h2>Add New Book</h2>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Title</label>

            <input
              type="text"
              placeholder="Enter book title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            {errors.title && (
              <p className="error">{errors.title}</p>
            )}
          </div>

          <div className="form-group">
            <label>Author</label>

            <input
              type="text"
              placeholder="Enter author name"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            />

            {errors.author && (
              <p className="error">{errors.author}</p>
            )}
          </div>

          <div className="form-group">
            <label>Language</label>

            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option value="">Choose a Language</option>
              <option>English</option>
              <option>Nepali</option>
              <option>Hindi</option>
            </select>

            {errors.language && (
              <p className="error">{errors.language}</p>
            )}
          </div>

          <div className="form-group">
            <label>Status</label>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="">Choose an option</option>
              <option>Available</option>
              <option>Issued</option>
            </select>

            {errors.status && (
              <p className="error">{errors.status}</p>
            )}
          </div>

          <button type="submit">
            Add Book
          </button>

        </form>
      </div>
    </div>
  );
}

export default BookForm;