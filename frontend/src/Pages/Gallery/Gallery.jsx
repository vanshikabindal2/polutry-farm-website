import { useState, useEffect, useRef, useCallback } from "react";
import "./Gallery.css";
import hen1 from "../../assets/hen1.jpeg";
import hen2 from "../../assets/hen2.jpeg";
import hen3 from "../../assets/hen3.jpeg";
import hen4 from "../../assets/hen4.jpeg";
import hen5 from "../../assets/hen5.jpeg";
import hen6 from "../../assets/hen6.jpeg";
import hen7 from "../../assets/hen7.jpeg";
import hen8 from "../../assets/hen8.jpeg";
import hen9 from "../../assets/hen9.jpeg";
import hen10 from "../../assets/hen10.jpeg";
import hen11 from "../../assets/hen11.jpeg";
import hen12 from "../../assets/hen12.jpeg";
import hen13 from "../../assets/hen13.jpeg";
import video1 from "../../assets/video1.mp4";
import video2 from "../../assets/video2.mov";
import video3 from "../../assets/video3.mp4";
import video4 from "../../assets/video4.mp4";
import video5 from "../../assets/video5.mp4";
import video6 from "../../assets/video6.mp4";

const DEMO_ITEMS = [
  { id: 1, type: "photo", src: hen1 },
  { id: 2, type: "photo", src: hen2 },
  { id: 3, type: "photo", src: hen3 },
  { id: 4, type: "photo", src: hen4 },
  { id: 5, type: "photo", src: hen5 },
  { id: 6, type: "photo", src: hen6 },
  { id: 7, type: "photo", src: hen7 },
  { id: 8, type: "photo", src: hen8 },
  { id: 9, type: "photo", src: hen9 },
  { id: 10, type: "photo", src: hen10 },
  { id: 11, type: "photo", src: hen11 },
  { id: 12, type: "photo", src: hen12 },
  { id: 13, type: "photo", src: hen13 },
  { id: 14, type: "video", src: video1 },
  { id: 15, type: "video", src: video2 },
  { id: 16, type: "video", src: video3 },
  { id: 17, type: "video", src: video4 },
  { id: 18, type: "video", src: video5 },
  { id: 19, type: "video", src: video6 },
];

const DEMO_STATS = [
  { value: "5000+", label: "Assel birds" },
  { value: "8+", label: "Years of experience" },
  { value: "Daily", label: "Fresh supply" },
];


const ITEMS_PER_PAGE = 8;

export default function Gallery({
  items = DEMO_ITEMS,
  farmName = "Our Poultry Farm",
  title = "Our Farm Gallery",
  subtitle = "See our farm, Assels, Chick's and our daily work through photos and videos.",
  stats = DEMO_STATS,
  contactLabel = "Contact us for a farm visit",
  contactHref = "/contact",
}) {
  const [openIndex, setOpenIndex] = useState(null); // null matlab badi view band hai

  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  const itemsOnScreen = items.slice(0, visibleCount);
  const remainingCount = items.length - visibleCount;

  function showMore() {
    setVisibleCount((count) => count + ITEMS_PER_PAGE);
  }

  // Badi view ko band karna, aage aur peeche jaana
  const closeLightbox = useCallback(() => setOpenIndex(null), []);

  const showNext = useCallback(() => {
    setOpenIndex((current) => (current + 1) % items.length);
  }, [items.length]);

  const showPrevious = useCallback(() => {
    setOpenIndex((current) => (current - 1 + items.length) % items.length);
  }, [items.length]);

  return (
    <section className="gallery-section" id="gallery">
      <div className="gallery-container">
        {/* Heading aur contact button */}
        <header className="gallery-header">
          <div className="gallery-header-text">
            <p className="gallery-farm-name">{farmName}</p>
            <h2 className="gallery-title">{title}</h2>
            <p className="gallery-subtitle">{subtitle}</p>
          </div>
          <a className="gallery-contact-button" href={contactHref}>
            {contactLabel}
          </a>
        </header>

        {/* Farm ke numbers */}
        {stats.length > 0 && (
          <dl className="gallery-stats">
            {stats.map((stat) => (
              <div className="gallery-stat" key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {/* Photos aur videos ek saath */}
        {items.length === 0 ? (
          <p className="gallery-empty">There are no photos or videos yet.</p>
        ) : (
          <div className="gallery-grid">
            {itemsOnScreen.map((item, position) => (
              <GalleryItem
                key={item.id}
                item={item}
                position={position}
                onOpen={() => setOpenIndex(position)}
              />
            ))}
          </div>
        )}

        {remainingCount > 0 && (
          <div className="gallery-more">
            <button type="button" className="gallery-more-button" onClick={showMore}>
              Show more ({remainingCount})
            </button>
          </div>
        )}
      </div>

      {/* Kisi item par click karne par badi view */}
      {openIndex !== null && items[openIndex] && (
        <Lightbox
          items={items}
          currentIndex={openIndex}
          onClose={closeLightbox}
          onNext={showNext}
          onPrevious={showPrevious}
          onSelect={setOpenIndex}
        />
      )}
    </section>
  );
}

// Grid ka ek box: photo ya video
function GalleryItem({ item, position, onOpen }) {
  const videoRef = useRef(null);
  const isVideo = item.type === "video";

  // Mouse le jaane par video bina awaaz ke chalti hai, hatane par ruk jaati hai
  function playPreview() {
    if (videoRef.current) videoRef.current.play().catch(() => {});
  }

  function stopPreview() {
    if (!videoRef.current) return;
    videoRef.current.pause();
    videoRef.current.currentTime = 0.1;
  }

  const sizeClass = item.size ? ` size-${item.size}` : "";

  return (
    <button
      className={"gallery-item" + sizeClass}
      style={{ animationDelay: `${Math.min(position, 9) * 55}ms` }}
      onClick={onOpen}
      onMouseEnter={isVideo ? playPreview : undefined}
      onMouseLeave={isVideo ? stopPreview : undefined}
      onFocus={isVideo ? playPreview : undefined}
      onBlur={isVideo ? stopPreview : undefined}
      aria-label={`Open ${isVideo ? "video" : "photo"}: ${item.title || ""}`}
    >
      {isVideo ? (
        <video
          ref={videoRef}
          src={withFirstFrame(item.src)}
          poster={item.poster}
          muted
          loop
          playsInline
          preload="metadata"
        />
      ) : (
        <img src={item.src} alt={item.title || "Farm photo"} loading="lazy" />
      )}

      {isVideo && (
        <span className="gallery-play-badge" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18">
            <path d="M8 5v14l11-7z" fill="currentColor" />
          </svg>
        </span>
      )}

      <span className="gallery-item-info">
        {item.category && <span className="gallery-tag">{item.category}</span>}
        {item.title && <span className="gallery-item-title">{item.title}</span>}
      </span>
    </button>
  );
}

// Badi view, neeche chhoti photos ki line ke saath
function Lightbox({ items, currentIndex, onClose, onNext, onPrevious, onSelect }) {
  const item = items[currentIndex];
  const swipeStartX = useRef(null);
  const activeThumbRef = useRef(null);

  // Esc se band, arrow keys se aage-peeche.
  // Jab tak ye khula hai, peeche ka page scroll nahi hota.
  useEffect(() => {
    function handleKey(event) {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onNext();
      if (event.key === "ArrowLeft") onPrevious();
    }

    window.addEventListener("keydown", handleKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose, onNext, onPrevious]);

  // Chuni hui chhoti photo ko beech mein rakhna
  useEffect(() => {
    if (activeThumbRef.current) {
      activeThumbRef.current.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
    }
  }, [currentIndex]);

  // Phone par swipe karke agla ya pichhla item
  function handleTouchStart(event) {
    swipeStartX.current = event.touches[0].clientX;
  }

  function handleTouchEnd(event) {
    if (swipeStartX.current === null) return;
    const distance = event.changedTouches[0].clientX - swipeStartX.current;
    if (distance < -50) onNext();
    if (distance > 50) onPrevious();
    swipeStartX.current = null;
  }

  // Andar click karne se badi view band na ho
  const stopClick = (event) => event.stopPropagation();

  return (
    <div
      className="gallery-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={item.title || "Gallery"}
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="lightbox-top-bar" onClick={stopClick}>
        <span className="lightbox-counter">
          {currentIndex + 1} / {items.length}
        </span>
        <button className="lightbox-button" onClick={onClose} aria-label="Close">
          ✕
        </button>
      </div>

      {items.length > 1 && (
        <>
          <button
            className="lightbox-button lightbox-arrow arrow-left"
            onClick={(event) => {
              stopClick(event);
              onPrevious();
            }}
            aria-label="Previous"
          >
            ‹
          </button>
          <button
            className="lightbox-button lightbox-arrow arrow-right"
            onClick={(event) => {
              stopClick(event);
              onNext();
            }}
            aria-label="Next"
          >
            ›
          </button>
        </>
      )}

      {/* key badalne se har naye item par zoom animation dobara chalti hai */}
      <figure className="lightbox-figure" key={item.id} onClick={stopClick}>
        {item.type === "video" ? (
          <video src={item.src} poster={item.poster} controls autoPlay playsInline />
        ) : (
          <img src={item.src} alt={item.title || "Farm photo"} />
        )}
        <figcaption>
          <strong>{item.title}</strong>
          {item.category && <span className="gallery-tag">{item.category}</span>}
          {item.desc && <p>{item.desc}</p>}
        </figcaption>
      </figure>

      <div className="lightbox-thumbs" onClick={stopClick}>
        {items.map((thumb, index) => (
          <button
            key={thumb.id}
            ref={index === currentIndex ? activeThumbRef : null}
            className={"lightbox-thumb" + (index === currentIndex ? " is-active" : "")}
            onClick={() => onSelect(index)}
            aria-label={`Open item ${index + 1}`}
          >
            {thumb.type === "video" ? (
              <video src={withFirstFrame(thumb.src)} poster={thumb.poster} muted preload="metadata" playsInline />
            ) : (
              <img src={thumb.src} alt="" loading="lazy" />
            )}
            {thumb.type === "video" && <span className="lightbox-thumb-play">▶</span>}
          </button>
        ))}
      </div>
    </div>
  );
}

// Video ka pehla frame dikhane ke liye, warna kaala box dikhta hai
function withFirstFrame(url) {
  return url.includes("#") ? url : url + "#t=0.1";
}