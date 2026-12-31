import './preparation.css'

export default function Preparation(){
  return(
    <section id="preparation" className="section_observer">
      <div id="preparation-container">
        <h2>Sua preparação<br/> começa com organização</h2>
        <p>Ter um planejamento ajuda a aproveitar melhor o tempo disponível e evita que disciplinas importantes fiquem para trás.</p>

        <div id="preparation-checklist-container">
          <div className="preparation-checklist">
            <img src="/icons/check.webp" width="23" height="23" alt="" />
            <span>Definir horários de estudo compatíveis com sua rotina.</span>
          </div>
          <div className="preparation-checklist">
            <img src="/icons/check.webp" width="23" height="23" alt="" />
            <span>Dividir os conteúdos em etapas para facilitar o acompanhamento.</span>
          </div>
          <div className="preparation-checklist">
            <img src="/icons/check.webp" width="23" height="23" alt="" />
            <span>Reservar momentos para revisões e resolução de exercícios.</span>
          </div>
          <div className="preparation-checklist">
            <img src="/icons/check.webp" width="23" height="23" alt="" />
            <span>Direcionar os estudos para os conteúdos mais cobrados.</span>
          </div>
        </div>
      </div>
    </section>
  )
}
