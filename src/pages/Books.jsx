import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import Navbar from "../components/Navbar";
import StatsCard from "../components/StatsCard";
import BookTable from "../components/BookTable";
import EmptyState from "../components/EmptyState";

import {
  getBooks,
  saveBooks,
} from "../utils/localStorage";

function Books() {
  const [books, setBooks] =useState(getBooks());

  const navigate = useNavigate();

  const availableBooks = books.filter(
    (book) => book.status === "AVAILABLE"
  ).length;

  const issuedBooks = books.filter(
    (book) => book.status === "ISSUED"
  ).length;

  // Delete Book
  const handleDelete = (id) => {
    const updatedBooks = books.filter(
      (book) => book.id !== id
    );

    saveBooks(updatedBooks);
    setBooks(updatedBooks);

    // Toast Message
    toast.success("Book Deleted Successfully!", {
      position: "top-right",
      autoClose: 2500,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: "light",
    });
  };

  // Edit Book
  const handleEdit = (book) => {
    navigate(`/edit-book/${book.id}`);
  };

  return (
    <>
      <Navbar
        buttonText="Add Book"
        buttonLink="/"
      />

      <div className="container">
        <div className="stats-container">
          <StatsCard
            title="Books Available"
            count={availableBooks}
          />

          <StatsCard
            title="Issued Books"
            count={issuedBooks}
          />
        </div>

        {books.length === 0 ? (
          <EmptyState />
        ) : (
          <BookTable
            books={books}
            onDelete={handleDelete}
            onEdit={handleEdit}
          />
        )}
      </div>

      <div className="container">
        <footer className="footer">
          <p>© 2025 Library System. All rights reserved...</p>
        </footer>
      </div>
    </>
  );
}

export default Books;