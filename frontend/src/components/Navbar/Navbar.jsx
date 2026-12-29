import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaPhoneAlt } from "react-icons/fa";
import "./Navbar.css";

const MENU = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  {
    label: "Products",
    href: "/products",
    // sub: [
    //   { label: "Fresh Eggs", href: "/products/fresh-eggs" },
    //   { label: "Organic Chicken", href: "/products/organic-chicken" },
    //   { label: "Poultry Feed", href: "/products/poultry-feed" },
    // ],
  },
  { label: "Contact us", href: "/contact" },
];

const BRAND = "CoopFarm";


const PHONE = "+919871782194"; // dialer me ye jayega
const PHONE_TEXT = "+91 98717 82194"; // button pe ye dikhega

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openSub, setOpenSub] = useState(null);

  const { pathname } = useLocation();

  const closeMenu = () => {
    setMenuOpen(false);
    setOpenSub(null);
  };

  // scroll karne par navbar ka look badlo / chhupao
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      setHidden(window.scrollY > 250);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // menu khula ho to page scroll band
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // badi screen par mobile menu band
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 991) closeMenu();
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // page badalte hi menu band
  useEffect(() => {
    closeMenu();
  }, [pathname]);

  const handleItemClick = (item, e) => {
    // mobile par sub menu wale item se pehle dropdown khulega
    if (item.sub && window.innerWidth <= 991) {
      e.preventDefault();
      setOpenSub(openSub === item.label ? null : item.label);
    } else {
      setMenuOpen(false);
    }
  };

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  let navClass = "navbar";
  if (scrolled) navClass += " scrolled";
  if (hidden && !menuOpen) navClass += " hide";

  return (
    <>
      <header className={navClass}>
        <div className="nav-inner">
          <Link to="/" className="logo" aria-label="CoopFarm home">
            <svg viewBox="0 0 60 60" aria-hidden="true">
              <circle className="ring" cx="30" cy="30" r="27" />
              <path
                className="egg"
                d="M30 12c8 0 13 10 13 18a13 13 0 0 1-26 0c0-8 5-18 13-18z"
              />
              <path className="check" d="M23 31l5 5 10-11" />
            </svg>

            <span className="logo-text" aria-hidden="true">
              {BRAND.split("").map((ch, i) => (
                <span key={i} style={{ "--i": i }}>
                  {ch}
                </span>
              ))}
            </span>
          </Link>

          <button
            className={`burger ${menuOpen ? "open" : ""}`}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <i></i>
            <i></i>
            <i></i>
          </button>

          <ul className={`menu ${menuOpen ? "open" : ""}`}>
            {MENU.map((item) => {
              const subActive = item.sub?.some((sub) => pathname === sub.href);

              let itemClass = item.sub ? "has-sub" : "";
              if (openSub === item.label) itemClass += " open";

              return (
                <li key={item.label} className={itemClass}>
                  <Link
                    to={item.href}
                    className={isActive(item.href) || subActive ? "active" : ""}
                    onClick={(e) => handleItemClick(item, e)}
                  >
                    {item.label}
                    {item.sub && <b className="caret"></b>}
                  </Link>

                  {item.sub && (
                    <ul className="sub">
                      {item.sub.map((sub) => (
                        <li key={sub.label}>
                          <Link
                            to={sub.href}
                            className={pathname === sub.href ? "active" : ""}
                            onClick={() => setMenuOpen(false)}
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}

            {/* call button */}
            <li className="call-item">
              <a href={`tel:${PHONE}`} className="call-btn" onClick={closeMenu}>
                <FaPhoneAlt />
                {PHONE_TEXT}
              </a>
            </li>
          </ul>
        </div>
      </header>

      <div
        className={`overlay ${menuOpen ? "show" : ""}`}
        onClick={() => setMenuOpen(false)}
      />
    </>
  );
}