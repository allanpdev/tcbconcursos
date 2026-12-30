import './hero.css'
import Button from '@/app/components/Button'

export default function Hero(){
	return(
		<main id="hero" className="section_observer">
			<div id="hero-container">
				<div id="hero-content">
					<img aria-hidden src="/images/apostila.webp" alt="File icon" width="180" height="180" fetchPriority='high'/>
					<h1>Apostila Preparatória Concurso Técnico do Seguro Social</h1>
					<p>Apostila digital em PDF com conteúdo organizado por disciplinas mais cobradas, questões de concursos anteriores e exercícios comentados."  </p>
				</div>

				<div id="hero-price">
					<span>De <s>R$79,90</s> por:</span>
					<strong>R$ 19,90</strong>
				</div>

				<div id='hero-cta'>
					<Button text="Adquirir Material" icon="/icons/fa-arrow-right.svg" variant="style1" link="https://chk.eduzz.com/G92KY83XWE" outline="darkblue-outline"/>

					<small>✏️ Pratique com 1.500 questões comentadas</small>
				</div>
			</div>
		</main>
	)
}
