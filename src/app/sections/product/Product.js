import './product.css'
import Button from '@/app/components/Button'

export default function Product(){
  return(
    <section id="product" className="section_observer">
      <div id='product-container'>
        <div id="product-intro">
            <img src="/images/im.png" width="160" alt=""/>
            <h3>Conteúdo da apostila</h3>
            <p>O estudo para Técnico do Seguro Social exige conhecimentos em diferentes disciplinas. Organizar os conteúdos, acompanhar o próprio progresso e resolver questões são etapas importantes para desenvolver o domínio dos assuntos cobrados na prova.</p>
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

        <Button text="Quero me preparar" icon="/icons/fa-arrow-right.svg" variant="style1" link="https://chk.eduzz.com/G92KY83XWE" outline="blue-outline"/>
      </div>
    </section>
  )
}
