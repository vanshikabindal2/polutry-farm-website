import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "./OurProduct.css";


gsap.registerPlugin(ScrollTrigger, useGSAP);

const products = [
  {
    icon: "🐣",
    title: "Chicks",
    description:
      "The Parrot Beak Chick is a rare, striking breed, recognized for its distinct curved beak, sturdy build, and potential for vibrant plumage and spirited temperament.",
  },
  {
    icon: "🐓",
    title: "Aseel",
    description:
      "The Parrot Beak Long tail Aseel is a remarkable breed of game fowl known for its distinct parrot-like curved beak and elegantly long tail feathers.",
  },
  {
    icon: "🐔",
    title: "Hen",
    description:
      "The Parrot Beak Hen is a unique poultry breed, known for its distinct curved beak, elegant appearance, robust build, and spirited yet graceful demeanor.",
  },
  {
    icon: "🐕",
    title: "Dog",
    description:
      "Dogs are loyal and friendly animals, known for their intelligence, playful nature, protective instincts, and loving companionship.",
  },
  {
    icon: "🐟",
    title: "Fish",
    description:
      "Fish are fascinating aquatic animals, known for their beautiful colors, graceful swimming, diverse species, and peaceful presence in water.",
  },
  {
    icon: "🦜",
    title: "Parrot Beak Aseel",
    description:
      "The Parrot Beak Aseel is a distinctive game fowl, recognized for its curved parrot-like beak, upright stance, and strong, muscular build.",
  },
];

const OurProduct = () => {
  const sectionRef = useRef(null);
  const sliderRef = useRef(null);

  // direction: 1 = aage, -1 = peeche
  const slide = (direction) => {
    const slider = sliderRef.current;
    const card = slider.querySelector(".card-slot");
    const maxScroll = slider.scrollWidth - slider.clientWidth;

    const atStart = slider.scrollLeft <= 2;
    const atEnd = slider.scrollLeft >= maxScroll - 2;

    if (direction === 1 && atEnd) {
      // last card ke baad wapas shuru se
      slider.scrollTo({ left: 0, behavior: "smooth" });
    } else if (direction === -1 && atStart) {
      slider.scrollTo({ left: maxScroll, behavior: "smooth" });
    } else {
      // 24 = cards ke beech ka gap
      slider.scrollBy({
        left: direction * (card.offsetWidth + 24),
        behavior: "smooth",
      });
    }
  };

  useGSAP(
    () => {
      const section = sectionRef.current;
      const q = gsap.utils.selector(section);
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // heading animation
        const head = gsap.timeline({
          scrollTrigger: { trigger: section, start: "top 75%" },
        });

        head
          .from(q(".products-label"), { scaleX: 0, autoAlpha: 0, duration: 0.7, ease: "back.out(1.7)" })
          .from(q(".products-label span"), { scaleX: 0, duration: 0.4 })
          .from(q(".word"), { yPercent: 110, rotation: 8, duration: 0.8, stagger: 0.08, ease: "power4.out" }, "-=0.5")
          .from(q(".products-heading p"), { autoAlpha: 0, letterSpacing: "8px", duration: 0.8 }, "-=0.4");

        // cards board ki tarah jhool ke aate hain
        q(".card-slot").forEach((slot, index) => {
          const pick = gsap.utils.selector(slot);

          const tl = gsap.timeline({
            delay: Math.min(index, 3) * 0.17,
            scrollTrigger: { trigger: slot, start: "top 82%", once: true },
          });

          tl.from(pick(".card-motion"), {
            rotationX: -95,
            transformPerspective: 900,
            duration: 1.8,
            ease: "elastic.out(1, 0.45)",
          })
            .from(pick(".card-motion"), { autoAlpha: 0, duration: 0.25 }, 0)
            .from(pick(".icon-motion"), { y: -90, scale: 0, duration: 1, ease: "bounce.out" }, 0.35)
            .from(pick(".product-card h3, .product-card p"), { y: 25, autoAlpha: 0, duration: 0.5, stagger: 0.12 }, 0.45)
            .from(pick(".product-line"), { scaleX: 0, duration: 0.6, ease: "power3.out" }, 0.6)
            .from(pick(".product-bottom"), { y: 45, duration: 0.9, ease: "back.out(3)" }, 0.7);
        });

        // fast scroll karo to cards thoda hilte hain
        const swing = q(".card-motion").map((el) =>
          gsap.quickSetter(el, "rotation", "deg")
        );
        const wind = { angle: 0 };
        const apply = () =>
          swing.forEach((set, i) => set(wind.angle * (i % 2 ? 0.7 : 1)));
        const clamp = gsap.utils.clamp(-9, 9);

        ScrollTrigger.create({
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const angle = clamp(self.getVelocity() / -180);
            if (Math.abs(angle) > Math.abs(wind.angle)) {
              wind.angle = angle;
              gsap.to(wind, {
                angle: 0,
                duration: 1.6,
                ease: "elastic.out(1, 0.3)",
                overwrite: true,
                onUpdate: apply,
              });
            }
          },
        });

        // icons upar-neeche float
        gsap.to(q(".icon-float"), {
          y: -8,
          duration: 1.4,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          stagger: 0.25,
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section className="products-section" ref={sectionRef}>
      <div className="products-container">
        <div className="products-heading">
          <div className="products-label">
            <span></span>
            Our Products
            <span></span>
          </div>

          <h2>
            {["What", "We", "Provide", "For", "Your"].map((w) => (
              <React.Fragment key={w}>
                <span className="word-mask"><span className="word">{w}</span></span>{" "}
              </React.Fragment>
            ))}
            <br />
            <strong>
              <span className="word-mask"><span className="word">Better</span></span>{" "}
              <span className="word-mask"><span className="word">Health</span></span>
            </strong>
          </h2>

          <p>Natural • Healthy • Reliable</p>
        </div>

        <div className="slider-controls">
          <button type="button" onClick={() => slide(-1)} aria-label="Previous product">‹</button>
          <button type="button" onClick={() => slide(1)} aria-label="Next product">›</button>
        </div>

        <div className="products-grid" ref={sliderRef}>
          {products.map((product) => (
            <div className="card-slot" key={product.title}>
              <div className="card-motion">
                <div className="product-card">
                  <div className="product-icon">
                    <span className="icon-float">
                      <span className="icon-motion">{product.icon}</span>
                    </span>
                  </div>
                  <h3>{product.title}</h3>
                  <div className="product-line"></div>
                  <p>{product.description}</p>
                  <div className="product-bottom"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurProduct;