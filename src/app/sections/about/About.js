import './about.css'

export default function About(){
  return(
    <section id="about" className="section_observer">
      <div id="about-container">
        <div id="about-text">
          <span>O trabalho do Técnico do Seguro Social está diretamente relacionado à prestação dos serviços previdenciários à população. Entre suas atribuições estão atividades de orientação aos segurados, análise de informações e execução de procedimentos administrativos relacionados aos direitos previdenciários.</span>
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
