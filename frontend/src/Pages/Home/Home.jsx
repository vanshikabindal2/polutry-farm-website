// import { useState, useEffect, useRef } from "react";
// import "./Home.css";
// import WePrioritize from "../WePriotize/WePriotize";
// import Provide from "../Provide/Provide";
// import Features from "../Features/Features";
// import Stats from "../Stats/Stats";
// import OurService from "../OurServices/OurService";
// import OurProduct from "../OurProduct/OurProduct";
// import Testimonial from "../Testimonial/Testimonial";
// import Gallery from '../Gallery/Gallery'
// const SIZE = "?auto=compress&cs=tinysrgb&w=1200";

// const slides = [
//   {
//     image: "https://images.pexels.com/photos/19972937/pexels-photo-19972937.jpeg",
//     kicker: "No antibiotics, no growth stimulants!",
//     title:"Healthy Aseel birds for you every day!",
//     text: "Pure Aseel breed, raised with care and love.",
//     btn: "Contact us",
//     link: "/contact",
//   },
//   {
//     image: "https://images.pexels.com/photos/11350102/pexels-photo-11350102.jpeg",
//     kicker: "Free-range and happy",
//     title: "Healthy hens, happy farm",
//     text: "Our birds roam in open space with clean water and natural feed, every single day.",
//     btn: "About us",
//     link: "/about",
//   },
//   {
//     image: "https://images.pexels.com/photos/35877058/pexels-photo-35877058.jpeg",
//     kicker: "Quality you can taste",
//     title: "Farm-fresh poultry, delivered with care",
//     text: "Clean farms, honest feed and fast delivery, so your family always gets the best.",
//     btn: "Our products",
//     link: "/products",
//   },
// ];

// export default function Home() {
//   const [current, setCurrent] = useState(0);
//   const startX = useRef(0);

//   function showSlide(number) {
//     // last ke baad pehli slide, aur pehli se pehle last
//     setCurrent((number + slides.length) % slides.length);
//   }

//   // har 5.5 second me agli slide
//   useEffect(() => {
//     const timer = setTimeout(() => showSlide(current + 1), 5500);
//     return () => clearTimeout(timer);
//   }, [current]);

//   // mobile me swipe
//   function handleTouchStart(e) {
//     startX.current = e.touches[0].clientX;
//   }

//   function handleTouchEnd(e) {
//     const distance = e.changedTouches[0].clientX - startX.current;
//     if (distance > 50) showSlide(current - 1);
//     if (distance < -50) showSlide(current + 1);
//   }

//   return (
//     <>
//       <section
//         className="hero"
//         onTouchStart={handleTouchStart}
//         onTouchEnd={handleTouchEnd}
//       >
//         {slides.map((slide, i) => (
//           <div key={slide.title} className={i === current ? "slide active" : "slide"}>
//             <img
//               className="photo"
//               src={slide.image + SIZE}
//               alt={slide.title}
//               fetchPriority={i === 0 ? "high" : "low"}
//             />
//             <div className="caption">
//               <span className="kicker">{slide.kicker}</span>
//               <h1>{slide.title}</h1>
//               <p>{slide.text}</p>
//               <a href={slide.link} className="hero-btn">
//                 {slide.btn}
//               </a>
//             </div>
//           </div>
//         ))}

//         <button
//           className="hero-arrow prev"
//           aria-label="Previous slide"
//           onClick={() => showSlide(current - 1)}
//         />
//         <button
//           className="hero-arrow next"
//           aria-label="Next slide"
//           onClick={() => showSlide(current + 1)}
//         />

//         <div className="hero-dots">
//           {slides.map((slide, i) => (
//             <button
//               key={slide.title}
//               aria-label={`Go to slide ${i + 1}`}
//               onClick={() => showSlide(i)}
//             >
//               {i === current && <i />}
//             </button>
//           ))}
//         </div>
//       </section>

//       <WePrioritize />
//       <Provide />
//       <Features />
//       <Stats />
//       <Gallery/>
//       <OurService />
//       <OurProduct />
//       <Testimonial />
  
//     </>
//   );
// }






// import { useState, useEffect, useRef } from "react";
// import "./Home.css";

// import WePrioritize from "../WePriotize/WePriotize";
// import Provide from "../Provide/Provide";
// import Features from "../Features/Features";
// import Stats from "../Stats/Stats";
// import OurService from "../OurServices/OurService";
// import OurProduct from "../OurProduct/OurProduct";
// import Testimonial from "../Testimonial/Testimonial";
// import Gallery from "../Gallery/Gallery";

// const SIZE = "?auto=compress&cs=tinysrgb&w=1200";

// // const API_URL = "http://localhost:5000/api";
// const API_URL = "https://backend-psi-six-96.vercel.app/api";
// // Already added banners
// const defaultSlides = [
//   {
//     image: "https://images.pexels.com/photos/19972937/pexels-photo-19972937.jpeg",
//     kicker: "No antibiotics, no growth stimulants!",
//     title: "Healthy Aseel birds for you every day!",
//     text: "Pure Aseel breed, raised with care and love.",
//     btn: "Contact us",
//     link: "/contact",
//   },
//   {
//     image: "https://images.pexels.com/photos/11350102/pexels-photo-11350102.jpeg",
//     kicker: "Free-range and happy",
//     title: "Healthy hens, happy farm",
//     text: "Our birds roam in open space with clean water and natural feed, every single day.",
//     btn: "About us",
//     link: "/about",
//   },
//   {
//     image: "https://images.pexels.com/photos/35877058/pexels-photo-35877058.jpeg",
//     kicker: "Quality you can taste",
//     title: "Farm-fresh poultry, delivered with care",
//     text: "Clean farms, honest feed and fast delivery, so your family always gets the best.",
//     btn: "Our products",
//     link: "/products",
//   },
// ];

// export default function Home() {
//   const [slides, setSlides] = useState(defaultSlides);
//   const [current, setCurrent] = useState(0);

//   const startX = useRef(0);

//   // Fetch admin banners
//   useEffect(() => {
//     const fetchBanners = async () => {
//       try {
//         const response = await fetch(`${API_URL}/banners`);
//         const result = await response.json();

//         if (!response.ok) {
//           throw new Error(result.message || "Unable to fetch banners");
//         }

//         const adminSlides = (result.data || []).map((banner) => ({
//           _id: banner._id,
//           image: banner.img,
//           kicker: banner.kicker,
//           title: banner.title,
//           text: banner.text,
//           btn: banner.btn,
//           link: banner.link,
//         }));

//         // Old banners first, admin banners after them
//         setSlides([...defaultSlides, ...adminSlides]);
//       } catch (error) {
//         console.error("Banner Fetch Error:", error);
//       }
//     };

//     fetchBanners();
//   }, []);

//   // Next / Previous slide
//   function showSlide(number) {
//     setCurrent((number + slides.length) % slides.length);
//   }

//   // Auto slide every 5.5 seconds
//   useEffect(() => {
//     if (slides.length <= 1) return;

//     const timer = setTimeout(() => {
//       showSlide(current + 1);
//     }, 5500);

//     return () => clearTimeout(timer);
//   }, [current, slides.length]);

//   // Mobile swipe
//   function handleTouchStart(e) {
//     startX.current = e.touches[0].clientX;
//   }

//   function handleTouchEnd(e) {
//     const distance = e.changedTouches[0].clientX - startX.current;

//     if (distance > 50) showSlide(current - 1);
//     if (distance < -50) showSlide(current + 1);
//   }

//   return (
//     <>
//       <section
//         className="hero"
//         onTouchStart={handleTouchStart}
//         onTouchEnd={handleTouchEnd}
//       >
//         {slides.map((slide, i) => (
//           <div
//             key={slide._id || slide.title}
//             className={i === current ? "slide active" : "slide"}
//           >
//             <img
//               className="photo"
//               src={slide.image + SIZE}
//               alt={slide.title}
//               fetchPriority={i === 0 ? "high" : "low"}
//             />

//             <div className="caption">
//               <span className="kicker">{slide.kicker}</span>

//               <h1>{slide.title}</h1>

//               <p>{slide.text}</p>

//               <a href={slide.link} className="hero-btn">
//                 {slide.btn}
//               </a>
//             </div>
//           </div>
//         ))}

//         {slides.length > 1 && (
//           <>
//             <button
//               className="hero-arrow prev"
//               aria-label="Previous slide"
//               onClick={() => showSlide(current - 1)}
//             />

//             <button
//               className="hero-arrow next"
//               aria-label="Next slide"
//               onClick={() => showSlide(current + 1)}
//             />

//             <div className="hero-dots">
//               {slides.map((slide, i) => (
//                 <button
//                   key={slide._id || slide.title}
//                   aria-label={`Go to slide ${i + 1}`}
//                   onClick={() => showSlide(i)}
//                 >
//                   {i === current && <i />}
//                 </button>
//               ))}
//             </div>
//           </>
//         )}
//       </section>

//       <WePrioritize />
//       <Provide />
//       <Features />
//       <Stats />
//       <Gallery />
//       <OurService />
//       <OurProduct />
//       <Testimonial />
//     </>
//   );
// }

import { useState, useEffect, useRef } from "react";
import "./Home.css";

import WePrioritize from "../WePriotize/WePriotize";
import Provide from "../Provide/Provide";
import Features from "../Features/Features";
import Stats from "../Stats/Stats";
import OurService from "../OurServices/OurService";
import OurProduct from "../OurProduct/OurProduct";
import Testimonial from "../Testimonial/Testimonial";
import Gallery from "../Gallery/Gallery";

// Live Backend URL
const API_URL = "https://backend-psi-six-96.vercel.app/api";

// Default banners
const defaultSlides = [
  {
    image:
      "https://images.pexels.com/photos/19972937/pexels-photo-19972937.jpeg",
    kicker: "No antibiotics, no growth stimulants!",
    title: "Healthy Aseel birds for you every day!",
    text: "Pure Aseel breed, raised with care and love.",
    btn: "Contact us",
    link: "/contact",
  },
  {
    image:
      "https://images.pexels.com/photos/11350102/pexels-photo-11350102.jpeg",
    kicker: "Free-range and happy",
    title: "Healthy hens, happy farm",
    text: "Our birds roam in open space with clean water and natural feed, every single day.",
    btn: "About us",
    link: "/about",
  },
  {
    image:
      "https://images.pexels.com/photos/35877058/pexels-photo-35877058.jpeg",
    kicker: "Quality you can taste",
    title: "Farm-fresh poultry, delivered with care",
    text: "Clean farms, honest feed and fast delivery, so your family always gets the best.",
    btn: "Our products",
    link: "/products",
  },
];

export default function Home() {
  const [slides, setSlides] = useState(defaultSlides);
  const [current, setCurrent] = useState(0);

  const startX = useRef(0);

  // Fetch banners from live backend
  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const response = await fetch(`${API_URL}/banners`);

        if (!response.ok) {
          throw new Error("Unable to fetch banners");
        }

        const result = await response.json();

        const adminSlides = (result.data || []).map((banner) => ({
          _id: banner._id,
          image: banner.img,
          kicker: banner.kicker,
          title: banner.title,
          text: banner.text,
          btn: banner.btn,
          link: banner.link || "/",
        }));

        // Admin banners first, default banners after them
        setSlides([...adminSlides, ...defaultSlides]);
        setCurrent(0);

      } catch (error) {
        console.error("Banner Fetch Error:", error);
        setSlides(defaultSlides);
      }
    };

    fetchBanners();
  }, []);

  // Next and previous slide
  function showSlide(number) {
    setCurrent((prev) => {
      return (number + slides.length) % slides.length;
    });
  }

  // Automatic slider
  useEffect(() => {
    if (slides.length <= 1) return;

    const timer = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5500);

    return () => clearTimeout(timer);
  }, [current, slides.length]);

  // Mobile swipe start
  function handleTouchStart(e) {
    startX.current = e.touches[0].clientX;
  }

  // Mobile swipe end
  function handleTouchEnd(e) {
    const distance = e.changedTouches[0].clientX - startX.current;

    if (distance > 50) {
      showSlide(current - 1);
    }

    if (distance < -50) {
      showSlide(current + 1);
    }
  }

  return (
    <>
      <section
        className="hero"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {slides.map((slide, i) => (
          <div
            key={slide._id || slide.title}
            className={i === current ? "slide active" : "slide"}
          >
            <img
              className="photo"
              src={slide.image}
              alt={slide.title}
              fetchPriority={i === 0 ? "high" : "low"}
            />

            <div className="caption">
              <span className="kicker">{slide.kicker}</span>

              <h1>{slide.title}</h1>

              <p>{slide.text}</p>

              <a href={slide.link} className="hero-btn">
                {slide.btn}
              </a>
            </div>
          </div>
        ))}

        {slides.length > 1 && (
          <>
            <button
              className="hero-arrow prev"
              aria-label="Previous slide"
              onClick={() => showSlide(current - 1)}
            />

            <button
              className="hero-arrow next"
              aria-label="Next slide"
              onClick={() => showSlide(current + 1)}
            />

            <div className="hero-dots">
              {slides.map((slide, i) => (
                <button
                  key={slide._id || slide.title}
                  aria-label={`Go to slide ${i + 1}`}
                  onClick={() => showSlide(i)}
                >
                  {i === current && <i />}
                </button>
              ))}
            </div>
          </>
        )}
      </section>

      <WePrioritize />
      <Provide />
      <Features />
      <Stats />
      <Gallery />
      <OurService />
      <OurProduct />
      <Testimonial />
    </>
  );
}
