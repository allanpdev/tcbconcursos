import './hero.css'
import Button from '@/app/components/Button'

export default function Hero(){
	return(
		<main id="hero" className="section_observer">
			<div id="hero-container">
				<div id="hero-content">
					<img aria-hidden src="/images/apostila.webp" alt="File icon" width="180" height="180" fetchPriority='high'/>
					<h1>Apostila Preparatória Concurso INSS: Técnico do Seguro Social</h1>
					<p>Tenha acesso a um material objetivo com as principais questões cobradas no concurso, conteúdos organizados por disciplinas e exercícios comentados para ajudar na fixação do conteúdo.</p>
				</div>

				<div id="hero-price">
					<span>De <s>R$34,90</s> por:</span>
					<strong>R$ 19,90</strong>
				</div>

				<div id='hero-cta'>
					<Button text="Garantir apostila" icon="/icons/fa-arrow-right.svg" variant="style1" link="https://chk.eduzz.com/G92KY83XWE" outline="darkblue-outline"/>

					<small>⚠️ Atenção! O edital irá sair em breve</small>
				</div>
			</div>
		</main>
	)
}
