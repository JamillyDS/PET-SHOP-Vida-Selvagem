import { useEffect, useState } from "react";

const SLIDES = [
  {
    imagem: "../images/gatos.png",
    src: "https",
    btnMenssage: "Titulo 1",
  },
  {
    imagem: "../images/cachorros.png",
    src: "https",
    btnMenssage: "Titulo 2",
  },
  {
    imagem: "/img",
    src: "https",
    btnMenssage: "Titulo 3",
  },
  {
    imagem: "/img",
    src: "https",
    btnMenssage: "Titulo 4",
  },
];

function Hero() {
  const [indice, setIndice] = useState(0);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setIndice((prev) => (prev + 1) % SLIDES.length);
    }, 5000);

    return () => clearInterval(intervalo);
  }, []);

  const slideAtual = SLIDES[indice];

  return (
    <div
      style={{
        backgroundImage: `url(${slideAtual.imagem})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "500px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#ffffff",
      }}
    >
      {SLIDES.map((slide, i) => {
        const ativo = i === indice;

        return (
          <div
            key={slide.src}
            style={{
              width: "100vw",
              marginTop: "4em",
              height: "406px",
              position: "absolute",
              inset: 0,
              // backgroundImage: `url(${slide.imagem})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              opacity: ativo ? 1 : 0, 
              transition: "opacity 0.8s ease-in-out",
              pointerEvents: "none",
              zIndex: "0",
              padding: "1em",
            }}
          />
        );
      })}

      <a href={SLIDES[indice].src}>
        <button>{SLIDES[indice].btnMenssage}</button>
      </a>
    </div>
  );
}

export default Hero;
