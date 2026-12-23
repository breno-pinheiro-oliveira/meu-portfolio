
import './App.css'

function App() {
  return (
    <div className="portfolio">
      <header className="header">
        <img className="logo" src="/Foto%20de%20Breno%20Pinheiro.jpg" ></img>

        <nav>
          <a href="#sobre">Sobre</a>
          <a href="#projetos">Projetos</a>
          <a href="#contato">Contato</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <p className="intro">Olá, meu nome é</p>

          <h1>
            Breno Pinheiro
            <br />
            de Oliveira
          </h1>

          <h2>Estudante de Ciência de Dados e Inteligência Artificial</h2>

          <p className="description">
            Estou desenvolvendo minhas habilidades em programação,
            análise de dados e inteligência artificial.
            Este é meu espaço para compartilhar projetos,
            aprendizados e minha evolução profissional.
          </p>

          <div className="buttons">
  <a
    href="https://github.com/breno-pinheiro-oliveira"
    target="_blank"
    rel="noopener noreferrer"
    className="btn primary"
  >
    Meu GitHub
  </a>

  <a
    href="https://www.linkedin.com/in/breno-pinheiro-oliveira/"
    target="_blank"
    rel="noopener noreferrer"
    className="btn secondary"
  >
    Meu LinkedIn
  </a>
</div>
        </section>

        <section id="sobre" className="section">
          <h2>Sobre mim</h2>
          <p>
            Sou estudante de Ciência de Dados e Inteligência
            Artificial. Tenho interesse em tecnologia,
            análise de dados e desenvolvimento de soluções
            utilizando programação.
          </p>
        </section>

        <section id="projetos" className="section">
          <h2>Meus projetos</h2>

          <div className="projects">
            <div className="project-card">
              <h3>Projeto em breve</h3>
              <p>
                Aqui apresentarei meus projetos de Python,
                SQL e Power BI.
              </p>
            </div>

            <div className="project-card">
              <h3>Em desenvolvimento</h3>
              <p>
                Novos projetos serão adicionados
                conforme minha evolução.
              </p>
            </div>
          </div>
        </section>

        <section id="contato" className="section">
  <h2>Vamos conversar?</h2>

  <p>
    Estou aberto a oportunidades de estágio
    e novos desafios na área de tecnologia.
  </p>

  <div className="buttons">
    <a
      href="https://github.com/breno-pinheiro-oliveira"
      target="_blank"
      rel="noopener noreferrer"
      className="btn primary"
    >
      GitHub
    </a>

    <a
      href="https://www.linkedin.com/in/breno-pinheiro-oliveira/"
      target="_blank"
      rel="noopener noreferrer"
      className="btn secondary"
    >
      LinkedIn
    </a>
  </div>
</section>
      </main>

      <footer>
        <p>© 2026 Breno Pinheiro de Oliveira</p>
      </footer>
    </div>
  )
}

export default App
