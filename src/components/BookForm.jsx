import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import { getBooks, saveBooks } from "../utils/localStorage";

function BookForm() {
  const navigate = useNavigate();
  const { id } = useParams();

  const isEditing = Boolean(id);

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [language, setLanguage] = useState("");
  const [status, setStatus] = useState("");

  const [errors, setErrors] = useState({});

// eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => {
    if (isEditing) {
      const books = getBooks();

      const book = books.find(
        (book) => String(book.id) === id
      );

      if (book) {
        setTitle(book.title);
        setAuthor(book.author);
        setLanguage(book.language);
        setStatus(book.status);
      }
    }
  }, [id, isEditing]);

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
      newErrors.language = "Please Select a Language...";
    }

    if (!status) {
      newErrors.status = "Please Select Status...";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length !== 0) return;

    const books = getBooks();

    if (isEditing) {
      const updatedBooks = books.map((book) =>
        String(book.id) === id
          ? {
              ...book,
              title,
              author,
              language,
              status,
            }
          : book
      );

      saveBooks(updatedBooks);

      toast.success("Book Updated Successfully", {
        position: "top-right",
        autoClose: 3000,
      });
    } else {
      const newBook = {
        id: Date.now(),
        title,
        author,
        language,
        status,
      };

      books.push(newBook);

      saveBooks(books);

      toast.success("Book Added Successfully", {
        position: "top-right",
        autoClose: 3000,
      });
    }

    navigate("/books");
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <h2>
          {isEditing ? "Edit Book" : "Add New Book"}
        </h2>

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
              <option>ENGLISH</option>
              <option>HINDI</option>
              <option>GUJARATI</option>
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
              <option value="">Choose Status</option>
              <option>AVAILABLE</option>
              <option>ISSUED</option>
            </select>

            {errors.status && (
              <p className="error">{errors.status}</p>
            )}
          </div>

          <button type="submit">
            {isEditing ? "Update Book" : "Add Book"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default BookForm;