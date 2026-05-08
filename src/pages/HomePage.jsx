import { useEffect, useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import BookGrid from "../components/books/BookGrid";
import CartDrawer from "../components/cart/CartDrawer";
import SearchBar from "../components/ui/SearchBar";
import { books } from "../mocks/books";

const CATEGORIES = ["Ficción", "Ensayo", "Poesía"];
const FORMATS = ["FÍSICO", "DIGITAL", "AMBOS"];
const SORTS = [
  { value: "relevance", label: "Relevancia" },
  { value: "price-asc", label: "Precio · menor" },
  { value: "price-desc", label: "Precio · mayor" },
  { value: "rating-desc", label: "Mejor valorados" },
  { value: "title-asc", label: "Título · A–Z" },
];

const PRICE_BOUNDS = (() => {
  const prices = books.map((b) => b.price);
  return [Math.floor(Math.min(...prices)), Math.ceil(Math.max(...prices))];
})();
const [PRICE_MIN, PRICE_MAX] = PRICE_BOUNDS;

const HomePage = () => {
  const [search, setSearch] = useState("");
  const [activeCategories, setActiveCategories] = useState([]);
  const [activeFormats, setActiveFormats] = useState([]);
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [minRating, setMinRating] = useState(0);
  const [priceRange, setPriceRange] = useState([PRICE_MIN, PRICE_MAX]);
  const [sort, setSort] = useState("relevance");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const toggle = (set, value, setter) => {
    setter(set.includes(value) ? set.filter((v) => v !== value) : [...set, value]);
  };

  const resetFilters = () => {
    setSearch("");
    setActiveCategories([]);
    setActiveFormats([]);
    setOnlyInStock(false);
    setMinRating(0);
    setPriceRange([PRICE_MIN, PRICE_MAX]);
    setSort("relevance");
  };

  const handlePriceMin = (event) => {
    const value = Math.min(Number(event.target.value), priceRange[1] - 1);
    setPriceRange([value, priceRange[1]]);
  };

  const handlePriceMax = (event) => {
    const value = Math.max(Number(event.target.value), priceRange[0] + 1);
    setPriceRange([priceRange[0], value]);
  };

  useEffect(() => {
    document.body.style.overflow = filtersOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [filtersOpen]);

  const filteredBooks = useMemo(() => {
    const normalized = search.toLowerCase().trim();

    let result = books.filter((book) => {
      if (
        normalized &&
        !book.title.toLowerCase().includes(normalized) &&
        !book.author.toLowerCase().includes(normalized)
      ) {
        return false;
      }
      if (activeCategories.length && !activeCategories.includes(book.category)) {
        return false;
      }
      if (activeFormats.length && !activeFormats.includes(book.format)) {
        return false;
      }
      if (onlyInStock && book.stock <= 0) {
        return false;
      }
      if (book.rating < minRating) {
        return false;
      }
      if (book.price < priceRange[0] || book.price > priceRange[1]) {
        return false;
      }
      return true;
    });

    switch (sort) {
      case "price-asc":
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case "rating-desc":
        result = [...result].sort((a, b) => b.rating - a.rating);
        break;
      case "title-asc":
        result = [...result].sort((a, b) => a.title.localeCompare(b.title));
        break;
      default:
        break;
    }

    return result;
  }, [search, activeCategories, activeFormats, onlyInStock, minRating, priceRange, sort]);

  const priceTouched =
    priceRange[0] !== PRICE_MIN || priceRange[1] !== PRICE_MAX;

  const activeCount =
    (search ? 1 : 0) +
    activeCategories.length +
    activeFormats.length +
    (onlyInStock ? 1 : 0) +
    (minRating > 0 ? 1 : 0) +
    (priceTouched ? 1 : 0);

  const pricePct = (value) =>
    ((value - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100;

  return (
    <section className="catalog">
      <header className="catalog__head">
        <p className="eyebrow">Catálogo · Otoño 2026</p>
        <h1 className="catalog__title">Una librería para detenerse.</h1>
        <SearchBar value={search} onChange={setSearch} />
      </header>

      <div className="catalog__bar">
        <button
          type="button"
          className="catalog__filters-toggle"
          onClick={() => setFiltersOpen(true)}
          aria-expanded={filtersOpen}
        >
          <SlidersHorizontal size={16} strokeWidth={1.5} />
          Filtros
          {activeCount > 0 ? <span className="catalog__filters-count">{activeCount}</span> : null}
        </button>

        <p className="catalog__count">
          <strong>{filteredBooks.length}</strong>
          <span> de {books.length} libros</span>
        </p>
      </div>

      <div className="catalog-layout">
        <aside
          className={`filters ${filtersOpen ? "is-open" : ""}`}
          aria-label="Filtros del catálogo"
        >
          <div className="filters__head">
            <p className="filters__title">Filtros</p>
            <button
              type="button"
              className="filters__close"
              onClick={() => setFiltersOpen(false)}
              aria-label="Cerrar filtros"
            >
              <X size={18} strokeWidth={1.5} />
            </button>
          </div>

          <div className="filters__group">
            <span className="filters__label">Categoría</span>
            <div className="chips">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`chip ${activeCategories.includes(cat) ? "is-active" : ""}`}
                  onClick={() => toggle(activeCategories, cat, setActiveCategories)}
                  aria-pressed={activeCategories.includes(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="filters__group">
            <span className="filters__label">Formato</span>
            <div className="chips">
              {FORMATS.map((format) => (
                <button
                  key={format}
                  type="button"
                  className={`chip chip--mono ${activeFormats.includes(format) ? "is-active" : ""}`}
                  onClick={() => toggle(activeFormats, format, setActiveFormats)}
                  aria-pressed={activeFormats.includes(format)}
                >
                  {format}
                </button>
              ))}
            </div>
          </div>

          <div className="filters__group">
            <div className="filters__label-row">
              <span className="filters__label">Precio</span>
              <span className="price-range__values">
                ${priceRange[0]} – ${priceRange[1]}
              </span>
            </div>
            <div
              className="price-range"
              style={{
                "--min-pct": `${pricePct(priceRange[0])}%`,
                "--max-pct": `${pricePct(priceRange[1])}%`,
              }}
            >
              <span className="price-range__track" />
              <span className="price-range__fill" />
              <input
                type="range"
                min={PRICE_MIN}
                max={PRICE_MAX}
                step="1"
                value={priceRange[0]}
                onChange={handlePriceMin}
                aria-label={`Precio mínimo, actualmente $${priceRange[0]}`}
                className="price-range__input price-range__input--min"
              />
              <input
                type="range"
                min={PRICE_MIN}
                max={PRICE_MAX}
                step="1"
                value={priceRange[1]}
                onChange={handlePriceMax}
                aria-label={`Precio máximo, actualmente $${priceRange[1]}`}
                className="price-range__input price-range__input--max"
              />
            </div>
            <div className="price-range__bounds">
              <span>${PRICE_MIN}</span>
              <span>${PRICE_MAX}</span>
            </div>
          </div>

          <div className="filters__group">
            <span className="filters__label">Rating mínimo</span>
            <div className="chips">
              {[0, 3.5, 4, 4.5].map((value) => (
                <button
                  key={value}
                  type="button"
                  className={`chip ${minRating === value ? "is-active" : ""}`}
                  onClick={() => setMinRating(value)}
                  aria-pressed={minRating === value}
                >
                  {value === 0 ? "Todos" : `${value.toFixed(1)}+`}
                </button>
              ))}
            </div>
          </div>

          <div className="filters__group">
            <span className="filters__label">Disponibilidad</span>
            <label className="filters__check">
              <input
                type="checkbox"
                checked={onlyInStock}
                onChange={(event) => setOnlyInStock(event.target.checked)}
              />
              <span>Sólo con stock</span>
            </label>
          </div>

          <div className="filters__group">
            <label className="filters__label" htmlFor="sort">Ordenar por</label>
            <select
              id="sort"
              className="filters__select"
              value={sort}
              onChange={(event) => setSort(event.target.value)}
            >
              {SORTS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="filters__foot">
            {activeCount > 0 ? (
              <button type="button" className="filters__reset" onClick={resetFilters}>
                Limpiar filtros
              </button>
            ) : (
              <p className="filters__hint">Combina varios filtros para refinar.</p>
            )}
            <button
              type="button"
              className="btn btn--primary filters__apply"
              onClick={() => setFiltersOpen(false)}
            >
              Ver {filteredBooks.length} resultados
            </button>
          </div>
        </aside>

        <div
          className={`filters__backdrop ${filtersOpen ? "is-open" : ""}`}
          onClick={() => setFiltersOpen(false)}
          aria-hidden="true"
        />

        <div className="catalog__results">
          {filteredBooks.length > 0 ? (
            <BookGrid books={filteredBooks} />
          ) : (
            <div className="catalog__empty">
              <p className="eyebrow">Sin resultados</p>
              <h2>No encontramos libros con esos criterios.</h2>
              <button type="button" className="btn btn--ghost" onClick={resetFilters}>
                Limpiar filtros
              </button>
            </div>
          )}
        </div>

        <CartDrawer />
      </div>
    </section>
  );
};

export default HomePage;
