// import { useCallback, useEffect, useRef, useState } from "react";
// import "./OurService.css";
// import hen12 from '../../assets/hen12.jpeg'
// import hen16 from '../../assets/hen16.jpeg'

// // Apni images import karo ya public folder ka path do
// const services = [
//   { img: hen16, title: "Chick's", text: "The Parrot Beak Chick is a rare breed known for its curved beak, sturdy build, and vibrant appearance.", link: "#" },
//   { img: hen12, title: "Aseel", text: "The Aseel Chick is a unique breed admired for its royal stance, strength, muscular build, and bold appearance.", link: "#" },
//   { img: "https://media.istockphoto.com/id/2201929296/photo/a-bright-colorful-cockerel-runs-across-a-meadow-movement-agriculture-and-farming.jpg?s=612x612&w=0&k=20&c=a_UKSSKb3lMquyJaA6geR2CfG_6T2IlQz3UN9OLePNg=", title: "Hen", text: "The Hen is known for its gentle nature, healthy build, natural beauty, and excellent egg-laying qualities.", link: "#" },
// ];

// const AUTOPLAY_MS = 3000;

// const getPerView = () => {
//   if (typeof window === "undefined") return 3;
//   if (window.innerWidth <= 640) return 1;
//   if (window.innerWidth <= 991) return 2;
//   return 3;
// };

// const ArrowRight = () => (
//   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
//     <path d="M4 12h16M14 6l6 6-6 6" />
//   </svg>
// );

// export default function OurService() {
//   const [index, setIndex] = useState(0);
//   const [perView, setPerView] = useState(getPerView);
//   const [step, setStep] = useState(0);
//   const [paused, setPaused] = useState(false);

//   const trackRef = useRef(null);
//   const touchX = useRef(null);

//   const maxIndex = Math.max(0, services.length - perView);

//   // card width + gap ko measure karo (resize par bhi)
//   const measure = useCallback(() => {
//     setPerView(getPerView());
//     const track = trackRef.current;
//     if (!track || !track.children[0]) return;
//     const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
//     setStep(track.children[0].offsetWidth + gap);
//   }, []);

//   useEffect(() => {
//     measure();
//     window.addEventListener("resize", measure);
//     return () => window.removeEventListener("resize", measure);
//   }, [measure]);

//   // perView badle to index bahar na nikle
//   useEffect(() => {
//     setIndex((i) => Math.min(i, maxIndex));
//   }, [maxIndex]);

//   const next = useCallback(
//     () => setIndex((i) => (i >= maxIndex ? 0 : i + 1)),
//     [maxIndex]
//   );
//   const prev = useCallback(
//     () => setIndex((i) => (i <= 0 ? maxIndex : i - 1)),
//     [maxIndex]
//   );

//   // auto slide
//   useEffect(() => {
//     const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
//     if (paused || reduce) return;
//     const id = setInterval(next, AUTOPLAY_MS);
//     return () => clearInterval(id);
//   }, [paused, next]);

//   const onTouchStart = (e) => {
//     touchX.current = e.touches[0].clientX;
//     setPaused(true);
//   };
//   const onTouchEnd = (e) => {
//     if (touchX.current !== null) {
//       const dx = e.changedTouches[0].clientX - touchX.current;
//       if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
//     }
//     touchX.current = null;
//     setPaused(false);
//   };

//   return (
//     <section className="service">
//       <div className="service__wrap">
//         <div className="service__head">
//           <div>
//             <div className="service__tag">Our Service</div>
//             <h2 className="service__title">Chicks , Assel, Hen</h2>
//           </div>

//           <div className="service__arrows">
//             <button type="button" onClick={prev} aria-label="Previous">
//               <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
//                 <path d="M15 5l-7 7 7 7" />
//               </svg>
//             </button>
//             <button type="button" onClick={next} aria-label="Next">
//               <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
//                 <path d="M9 5l7 7-7 7" />
//               </svg>
//             </button>
//           </div>
//         </div>

//         <div
//           className="service__viewport"
//           onMouseEnter={() => setPaused(true)}
//           onMouseLeave={() => setPaused(false)}
//           onFocus={() => setPaused(true)}
//           onBlur={() => setPaused(false)}
//           onTouchStart={onTouchStart}
//           onTouchEnd={onTouchEnd}
//         >
//           <div
//             ref={trackRef}
//             className="service__track"
//             style={{ transform: `translateX(${-index * step}px)` }}
//           >
//             {services.map((s, i) => (
//               <article className="service__card" key={i}>
//                 <div className="service__thumb">
//                   <img
//                     src={s.img}
//                     alt={s.title}
//                     onError={(e) => (e.currentTarget.style.display = "none")}
//                   />
//                 </div>
//                 <div className="service__cat">Poltry</div>
//                 <h3>{s.title}</h3>
//                 <hr />
//                 <p>{s.text}</p>
//                 <div className="service__notch" />
//                 <a className="service__go" href={s.link} aria-label={`Read more about ${s.title}`}>
//                   <ArrowRight />
//                 </a>
//               </article>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }



import { useCallback, useEffect, useRef, useState } from "react";
import "./OurService.css";

import hen12 from "../../assets/hen12.jpeg";
import hen16 from "../../assets/hen16.jpeg";

// const API_URL = "http://localhost:5000/api";
const API_URL = "https://backend-psi-six-96.vercel.app/api";
const defaultServices = [
  {
    img: hen16,
    title: "Chick's",
    text: "The Parrot Beak Chick is a rare breed known for its curved beak, sturdy build, and vibrant appearance.",
    link: "#",
    category: "Poultry",
  },
  {
    img: hen12,
    title: "Aseel",
    text: "The Aseel Chick is a unique breed admired for its royal stance, strength, muscular build, and bold appearance.",
    link: "#",
    category: "Poultry",
  },
  {
    img: "https://media.istockphoto.com/id/2201929296/photo/a-bright-colorful-cockerel-runs-across-a-meadow-movement-agriculture-and-farming.jpg?s=612x612&w=0&k=20&c=a_UKSSKb3lMquyJaA6geR2CfG_6T2IlQz3UN9OLePNg=",
    title: "Hen",
    text: "The Hen is known for its gentle nature, healthy build, natural beauty, and excellent egg-laying qualities.",
    link: "#",
    category: "Poultry",
  },
];

const AUTOPLAY_MS = 3000;

const getPerView = () => {
  if (typeof window === "undefined") return 3;
  if (window.innerWidth <= 640) return 1;
  if (window.innerWidth <= 991) return 2;
  return 3;
};

const ArrowRight = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
);

export default function OurService() {
  const [services, setServices] = useState(defaultServices);

  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(getPerView);
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);

  const trackRef = useRef(null);
  const touchX = useRef(null);

  // Fetch admin services from MongoDB
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await fetch(`${API_URL}/services`);
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Unable to fetch services");
        }

        const adminServices = (result.data || []).map((service) => ({
          _id: service._id,
          img: service.img,
          title: service.title,
          text: service.text,
          link: service.link,
          category: service.category || "Poultry",
        }));

        // Old services first, admin services after them
        setServices([...defaultServices, ...adminServices]);
      } catch (error) {
        console.error("Service Fetch Error:", error);
      }
    };

    fetchServices();
  }, []);

  const maxIndex = Math.max(0, services.length - perView);

  // Card width + gap measure
  const measure = useCallback(() => {
    setPerView(getPerView());

    const track = trackRef.current;

    if (!track || !track.children[0]) return;

    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;

    setStep(track.children[0].offsetWidth + gap);
  }, []);

  useEffect(() => {
    measure();

    window.addEventListener("resize", measure);

    return () => window.removeEventListener("resize", measure);
  }, [measure, services.length]);

  // Index limit
  useEffect(() => {
    setIndex((i) => Math.min(i, maxIndex));
  }, [maxIndex]);

  // Next and previous
  const next = useCallback(
    () => setIndex((i) => (i >= maxIndex ? 0 : i + 1)),
    [maxIndex]
  );

  const prev = useCallback(
    () => setIndex((i) => (i <= 0 ? maxIndex : i - 1)),
    [maxIndex]
  );

  // Auto slide
  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (paused || reduce || maxIndex === 0) return;

    const id = setInterval(next, AUTOPLAY_MS);

    return () => clearInterval(id);
  }, [paused, next, maxIndex]);

  // Mobile swipe
  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX;
    setPaused(true);
  };

  const onTouchEnd = (e) => {
    if (touchX.current !== null) {
      const dx = e.changedTouches[0].clientX - touchX.current;

      if (Math.abs(dx) > 50) {
        (dx < 0 ? next : prev)();
      }
    }

    touchX.current = null;
    setPaused(false);
  };

  return (
    <section className="service">
      <div className="service__wrap">

        <div className="service__head">
          <div>
            <div className="service__tag">Our Service</div>
            <h2 className="service__title">Chicks , Assel, Hen</h2>
          </div>

          <div className="service__arrows">
            <button type="button" onClick={prev} aria-label="Previous">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>

            <button type="button" onClick={next} aria-label="Next">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <div
          className="service__viewport"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div
            ref={trackRef}
            className="service__track"
            style={{
              transform: `translateX(${-index * step}px)`,
            }}
          >
            {services.map((s, i) => (
              <article
                className="service__card"
                key={s._id || s.title}
              >
                <div className="service__thumb">
                  <img
                    src={s.img}
                    alt={s.title}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </div>

                <div className="service__cat">
                  {s.category}
                </div>

                <h3>{s.title}</h3>

                <hr />

                <p>{s.text}</p>

                <div className="service__notch" />

                <a
                  className="service__go"
                  href={s.link || "#"}
                  aria-label={`Read more about ${s.title}`}
                >
                  <ArrowRight />
                </a>
              </article>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
