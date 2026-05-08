import BookCard from "./BookCard";

const BookGrid = ({ books }) => {
  return (
    <section className="book-grid">
      {books.map((book, index) => (
        <BookCard key={book.id} book={book} index={index} />
      ))}
    </section>
  );
};

export default BookGrid;
