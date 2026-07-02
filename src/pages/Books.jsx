import Navbar from "../components/Navbar";
import StatsCard from "../components/StatsCard";
import BookList from "../components/BookList";
import EmptyState from "../components/EmptyState";
import { getBooks } from "../utils/localStorage";

function Books() {

  const books = getBooks();

  const availableBooks =
    books.filter(book => book.status === "Available").length;

  const issuedBooks =
    books.filter(book => book.status === "Issued").length;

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

        {
          books.length === 0
            ? <EmptyState />
            : <BookList books={books} />
        }

      </div>
    </>
  );
}

export default Books;