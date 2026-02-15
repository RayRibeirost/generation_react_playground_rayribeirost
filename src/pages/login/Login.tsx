import { useState } from "react"
import Home from "../home/Home"
import Contador from "../contador/Contador"
import Tarefa from "../tarefa/Tarefa"

function Login() {
  const [isLogged, setIsLogged] = useState(false)

  return (
    <>
      { isLogged? (
        <>
          <Home titulo="Componente Home"  texto="Bem-vindo de Volta"/>
          <Contador />
          <Tarefa />
        </>
        ) : (
        <div>
          <h2>Componente Login</h2>
          <button onClick={() => setIsLogged(true)}>Entrar</button>
        </div>
        )} 
    </>
  )
}

export default Login