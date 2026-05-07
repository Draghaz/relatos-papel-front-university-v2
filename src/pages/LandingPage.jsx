import BookGrid from '../components/books/BookGrid';
import HeroSection from '../components/ui/HeroSection';
import { books } from '../mocks/books';

const LandingPage = () => {
  const featuredBooks = books.filter((book) => book.featured);

  return (
    <>
      <HeroSection />
      <section>
        <h2>Libros destacados</h2>
        <BookGrid books={featuredBooks} />
      </section>
    </>
  );
};

export default LandingPage;
