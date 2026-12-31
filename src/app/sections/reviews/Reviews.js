import './reviews.css'

export default function Reviews(){
    return(
      <section id="reviews" className="section_observer">
        <div id="reviews-container">
          <h2>Experiências de<br/>quem já começou</h2>
          <p>Confira alguns relatos de estudantes que já estão utilizando o material e conheça suas opiniões sobre a apostila. </p>

          <div id="reviews-slider">
            <button id='previous' className="analytics_click">
              <img src="/icons/fa-arrow-left.svg" alt='Anterior'/>
            </button>

            <div id='reviews-slider-container'>
              <img src="/images/review-1.webp" alt="Depoimento 1" className="card"/>
              <img src="/images/review-2.webp" alt="Depoimento 2" className="card"/>
              <img src="/images/review-3.webp" alt="Depoimento 3" className="card"/>
              <img src="/images/review-4.webp" alt="Depoimento 4" className="card"/>
            </div>

            <div id="slider-dots"></div>

            <button id='next' className="analytics_click">
              <img src="/icons/fa-arrow-right.svg" alt='Próximo'/>
            </button>
          </div>
        </div>
      </section>
    )
}
