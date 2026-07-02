import Navbar from "../components/Navbar";

function Home() {
  return (
    <>
      <Navbar
        buttonText="Details"
        buttonLink="/books"
      />

      <h2>Home Page</h2>
    </>
  );
}

export default Home;