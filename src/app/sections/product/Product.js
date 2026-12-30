import './product.css'
import Button from '@/app/components/Button'

export default function Product(){
  return(
    <section id="product" className="section_observer">
      <div id='product-container'>
        <div id="product-intro">
            <h3>Como se preparar pra prova?</h3>
            <p>Distribua os estudos entre as disciplinas, acompanhe o conteúdo programático e combine leitura teórica, resolução de questões e revisão dos assuntos estudados
    </p>
        </div>
        <div id="product-summary">
          <div className="product-summary-item">
            <img src='/icons/check2.webp' alt="Ícone checklist"/>
            <span>Língua Portuguesa</span>
          </div>

          <div className="product-summary-item">
            <img src='/icons/check2.webp' alt="Ícone checklist"/>
            <span>Ética no Serviço Público</span>
          </div>

          <div className="product-summary-item">
            <img src='/icons/check2.webp' alt="Ícone checklist"/>
            <span>Noções de Direito Constitucional</span>
          </div>

          <div className="product-summary-item">
            <img src='/icons/check2.webp' alt="Ícone checklist"/>
            <span>Raciocínio Lógico-Matemático</span>
          </div>

          <div className="product-summary-item">
            <img src='/icons/check2.webp' alt="Ícone checklist"/>
            <span>Regime Jurídico Único</span>
          </div>

          <div className="product-summary-item">
            <img src='/icons/check2.webp' alt="Ícone checklist"/>
            <span>Conhecimentos Específicos</span>
          </div>
        </div>
    
        <img src="/images/im.png" width="160" alt=""/>

        <Button text="Conferir material" icon="/icons/fa-arrow-right.svg" variant="style1" link="https://chk.eduzz.com/G92KY83XWE" outline="blue-outline"/>
      </div>
    </section>
  )
}
