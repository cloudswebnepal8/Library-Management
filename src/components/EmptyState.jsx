import emptyImage from "../assets/empty.png";

function EmptyState() {
  return (
    <div className="empty-state">
      <img
        src={emptyImage}
        alt="No books"
        className="empty-image"
      />

      <p>No books found in the library.</p>
    </div>
  );
}

export default EmptyState;