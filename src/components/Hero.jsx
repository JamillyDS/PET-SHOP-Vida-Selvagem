import { useEffect, useState } from "react";

const SLIDES = [
  {
    titulo: "titulo 1",
    imagem: "/img",
  },
  {
    titulo: "titulo 2",
    imagem: "/img",
  },
  {
    titulo: "titulo 3",
    imagem: "/img",
  },
  {
    titulo: "titulo 4",
    imagem: "/img",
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
        minHeight: "400px",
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
            key={slide.titulo}
            style={{
              marginTop: '4em', 
              height: '486px',
              position: "absolute",
              inset: 0,
              backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.45)), url(${slide.imagem})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              opacity: ativo ? 1 : 0,
              transition: "opacity 0.8s ease-in-out",
              pointerEvents: "none",
            }}
          />
        );
      })}
      <h1 style={{ position: "relative", zIndex: 1 }}>
        {SLIDES[indice].titulo}
      </h1>
    </div>
  );
}

export default Hero;
