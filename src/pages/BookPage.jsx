import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import useCart from "../hooks/useCart.js";
import { books } from "../mocks/books";

const BookPage = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const book = books.find((item) => item.id === Number(id));

  if (!book) {
    return (
      <section className="book-detail__notfound">
        <Link to="/home" className="back-link">
          <ArrowLeft size={16} strokeWidth={1.5} />
          Volver al catálogo
        </Link>
        <p>Libro no encontrado.</p>
      </section>
    );
  }

  return (
    <article className="book-detail">
      <Link to="/home" className="back-link" aria-label="Volver al catálogo">
        <ArrowLeft size={16} strokeWidth={1.5} />
        Volver al catálogo
      </Link>

      <div className="book-detail__grid">
        <img src={book.image} alt={book.title} />
        <div>
          <h1>{book.title}</h1>
          <p>{book.description}</p>
          <p>Categoría: {book.category}</p>
          <p>Rating: {book.rating}</p>
          <strong>${book.price.toFixed(2)}</strong>
          <button type="button" className="btn btn--primary" onClick={() => addToCart(book)}>
            Agregar al carrito
          </button>
        </div>
      </div>
    </article>
  );
};

export default BookPage;
