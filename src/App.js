import { useState } from "react";
import "./App.css";

function App() {
  const [altura, setAltura] = useState("");
  const [peso, setPeso] = useState("");
  const [resultado, setResultado] = useState(null);

  function calcularIMC(e) {
    e.preventDefault();

    const alt = parseFloat(altura) / 100; // cm para metros
    const imc = peso / (alt * alt);

    let classificacao = "";

    if (imc < 18.5) classificacao = "Abaixo do peso";
    else if (imc < 24.9) classificacao = "Peso normal";
    else if (imc < 29.9) classificacao = "Sobrepeso";
    else if (imc < 34.9) classificacao = "Obesidade Grau 1";
    else if (imc < 39.9) classificacao = "Obesidade Grau 2";
    else classificacao = "Obesidade Grau 3";

    setResultado({
      imc: imc.toFixed(2),
      classificacao,
    });
  }

  return (
    <div className="container">
      <h1>Calculadora de IMC</h1>

      <form onSubmit={calcularIMC}>
        <label>Altura (cm):</label>
        <input
          type="number"
          value={altura}
          onChange={(e) => setAltura(e.target.value)}
          required
        />

        <label>Peso (kg):</label>
        <input
          type="number"
          value={peso}
          onChange={(e) => setPeso(e.target.value)}
          required
        />

        <button type="submit">Calcular</button>
      </form>

      {resultado && (
        <div className="resultado">
          <h2>Seu IMC: {resultado.imc}</h2>
          <p>Classificação: {resultado.classificacao}</p>
        </div>
      )}
    </div>
  );
}

export default App;
