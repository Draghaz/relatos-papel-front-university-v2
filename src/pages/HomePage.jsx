import BookGrid from '../components/books/BookGrid';
import { books } from '../mocks/books';

const HomePage = () => {
  return (
    <section>
      <h1>Catalogo</h1>
      <BookGrid books={books} />
    </section>
  );
};

export default HomePage;
