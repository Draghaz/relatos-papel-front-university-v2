import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import useAuth from "../../hooks/useAuth.js";
import useCart from "../../hooks/useCart.js";
import { books } from "../../mocks/books";

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();
  const { cartItems } = useCart();
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  const searchResults = useMemo(() => {
    const normalized = searchQuery.toLowerCase().trim();
    if (!normalized) return [];
    return books
      .filter(
        (book) =>
          book.title.toLowerCase().includes(normalized) ||
          book.author.toLowerCase().includes(normalized),
      )
      .slice(0, 6);
  }, [searchQuery]);

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    if (searchResults.length === 1) {
      navigate(`/book/${searchResults[0].id}`);
      setSearchOpen(false);
      setSearchQuery("");
    } else if (searchResults.length > 1) {
      navigate("/home");
      setSearchOpen(false);
    }
  };

  const closeSearch = () => {
    setSearchOpen(false);
    setSearchQuery("");
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
    setSearchQuery("");
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className={`navbar ${scrolled ? "is-scrolled" : ""}`}>
      <div className="container navbar__content">
        <Link to="/" className="brand" aria-label="Relatos de Papel — inicio">
          Relatos<span className="brand__dot">.</span>de Papel
        </Link>

        <nav className="navbar__links" aria-label="Principal">
          <Link to="/home">Catálogo</Link>
          <Link to="/profile">Perfil</Link>
          {!isAuthenticated ? (
            <Link to="/login">Ingresar</Link>
          ) : (
            <button type="button" onClick={logout} className="navbar__logout">
              Salir
            </button>
          )}
        </nav>

        <div className="navbar__actions">
          <button
            type="button"
            className={`icon-btn ${searchOpen ? "is-active" : ""}`}
            aria-label={searchOpen ? "Cerrar búsqueda" : "Buscar"}
            aria-expanded={searchOpen}
            onClick={() => (searchOpen ? closeSearch() : setSearchOpen(true))}
          >
            <Search size={18} strokeWidth={1.5} />
          </button>

          <Link to="/checkout" className="icon-btn icon-btn--cart" aria-label={`Carrito, ${totalItems} artículos`}>
            <ShoppingBag size={18} strokeWidth={1.5} />
            {totalItems > 0 ? <span className="cart-badge">{totalItems}</span> : null}
          </Link>

          <button
            type="button"
            className="icon-btn icon-btn--menu"
            aria-label="Abrir menú"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      <div className={`navbar__search ${searchOpen ? "is-open" : ""}`}>
        <form className="container navbar__search-inner" onSubmit={handleSearchSubmit} role="search">
          <Search size={18} strokeWidth={1.5} />
          <input
            type="search"
            placeholder="Buscar por título o autor…"
            aria-label="Buscar libros"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            autoFocus={searchOpen}
          />
          {searchQuery ? (
            <button
              type="button"
              className="navbar__search-clear"
              onClick={() => setSearchQuery("")}
              aria-label="Limpiar búsqueda"
            >
              <X size={16} strokeWidth={1.5} />
            </button>
          ) : null}
        </form>

        {searchQuery.trim() ? (
          <div className="container navbar__search-results">
            {searchResults.length > 0 ? (
              <ul>
                {searchResults.map((book) => (
                  <li key={book.id}>
                    <Link to={`/book/${book.id}`} onClick={closeSearch}>
                      <img src={book.image} alt="" loading="lazy" />
                      <span className="navbar__search-meta">
                        <span className="navbar__search-title">{book.title}</span>
                        <span className="navbar__search-author">{book.author}</span>
                      </span>
                      <span className="navbar__search-price">${book.price.toFixed(2)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="navbar__search-empty">
                Sin resultados para <em>«{searchQuery}»</em>
              </p>
            )}
          </div>
        ) : null}
      </div>

      <div className={`mobile-menu ${menuOpen ? "is-open" : ""}`} role="dialog" aria-modal="true">
        <button
          type="button"
          className="mobile-menu__close"
          aria-label="Cerrar menú"
          onClick={() => setMenuOpen(false)}
        >
          <X size={22} strokeWidth={1.5} />
        </button>
        <p className="mobile-menu__brand">Relatos<span>.</span>de Papel</p>
        <nav className="mobile-menu__links" aria-label="Mobile">
          <Link to="/">Inicio</Link>
          <Link to="/home">Catálogo</Link>
          <Link to="/profile">Perfil</Link>
          <Link to="/checkout">Carrito ({totalItems})</Link>
          {!isAuthenticated ? (
            <Link to="/login">Ingresar</Link>
          ) : (
            <button type="button" onClick={logout}>Cerrar sesión</button>
          )}
        </nav>
        <p className="mobile-menu__meta">01 — OTOÑO 2026</p>
      </div>
    </header>
  );
};

export default Navbar;
