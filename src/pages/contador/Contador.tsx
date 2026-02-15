import { useEffect, useState } from "react"

function Contador() {
  const [valor, setValor] = useState(1);
  const [parOuImpar, setParOuImpar] = useState("impar");
  function handleClick() {
    setValor(valor + 1);
  }
  useEffect(() => {
    if (valor % 2 === 0) {
      setParOuImpar("par")
    } else {
      setParOuImpar("impar")
    }
  }, [valor])
  return (
    <div>
      <h2>Componente Contador</h2>
      <p>O valor atual é: {valor}, que é um valor {parOuImpar}</p>
      <button onClick={handleClick}>Adicionar 1</button>
    </div>
  );
}

export default Contador