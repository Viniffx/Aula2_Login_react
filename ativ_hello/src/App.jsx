import './styles/theme.css';
import './styles/global.css';
export function App() {
  
  return (
    <>
    <main>
      <h1>Bem Vindo</h1>
      <p>Entre com o seu nome e senha</p>
      
        <label>Nome:
            <input type="text" placeholder="Digite seu nome" required></input>
        </label>
        

  
        <label>Senha:
            <input type="password" placeholder="Digite sua senha" required></input>
        </label>
        

        <button type="submit">Enviar</button>
      </main>
    </>
  )
}

//export default App
