import Navbar from "../components/Navbar";
import BookForm from "../components/BookForm";

function Home() {
  return (
    <>
      <Navbar
        buttonText="Details"
        buttonLink="/books"
      />

      <BookForm />
    </>
  );
}

export default Home;