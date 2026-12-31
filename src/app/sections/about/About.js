import './about.css'

export default function About(){
  return(
    <section id="about" className="section_observer">
      <div id="about-container">
        <div id="about-text">
          <span>Acesse sua apostila em formato PDF e receba um arquivo bônus com questoes gabaritadas pelo CEBRASPE.</span>
        </div>

        <h2 id="about-title">O que você irá receber</h2>

        <div id="about-box-container">
          <div className="about-box">
            <img src="/icons/info-salario.webp" width="50" height="32" alt='Ícone ilustrativo'/>
            <h3>Apostila de estudos</h3>
            <span>Download liberado imediatamente após o pagamento</span>
          </div>
          <div className="about-box">
            <img src="/icons/info-exigencia.webp" width="32" height="32" alt='Ícone ilustrativo'/>
            <h3>PDF Bônus</h3>
            <span>1.500 questões gabaritadas com comentarios e respostas</span>
          </div>
          <div className="about-box">
            <img src="/icons/info-previsao.webp" width="32" height="32" alt='Ícone ilustrativo'/>
            <h3>Guia de estudos</h3>
            <span>Guia completo</span>
          </div>
        </div>
      </div>
    </section>
  )
}
