let cards = [
  {
    titulo: "Primeiro Titulo",
    texto: "Texto 1",
    btnLink: "http",
    img: "https",
  },
  {
    titulo: "Segundo Titulo",
    texto: "Texto 2",
    btnLink: "http",
    img: "https",
  },
];

function Hero() {
  return (
    <div>
      <div>
        <div>
          <h1>Teste</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque
            pariatur aperiam quisquam odit laborum, ut repellat ratione.
            Provident velit aperiam, consequuntur, sed assumenda cum atque
            itaque fuga, facilis sint dolore.
          </p>
          <button>Teste de btn</button>

          <div>
            <img src="#" alt="#" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
