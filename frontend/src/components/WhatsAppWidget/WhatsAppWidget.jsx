import { FaWhatsapp } from "react-icons/fa";

// number kaise bhi likho, neeche wali replace sirf digits rakhegi (91 zaroor ho)
const phone = "+91 9871782194".replace(/\D/g, "");

const message = encodeURIComponent(
  "Hello Cherukode farm, I want to know more about your services."
);

const css = `
/* neeche right wala gol button */
.whatsapp-button {
  position: fixed;
  right: 24px;
  bottom: 24px;
  z-index: 1000;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: #25d366;
  color: #fff;
  font-size: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}
`;

export default function WhatsAppWidget() {
  return (
    <>
      <style>{css}</style>

      <a
        className="whatsapp-button"
        href={`https://wa.me/${phone}?text=${message}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp />
      </a>
    </>
  );
}