import './hero.css'
import Button from '@/app/components/Button'

export default function Hero(){
	return(
		<main id="hero" className="section_observer">
			<div id="hero-container">
				<div id="hero-content">
					<img aria-hidden src="/images/apostila.webp" alt="File icon" width="210" height="210" fetchPriority='high'/>
					<h1>Apostila Concurso INSS 2027 -<br/> Conquiste sua vaga como Técnico <br/> do Seguro Social</h1>
					<p>Prepare-se para o concurso do INSS com um material completo e atualizado, com foco nas questões mais cobradas do concurso e exercícios práticos para fixação do conteúdo.</p>
				</div>

				<div id="hero-price">
					<span>De <s>R$79,90</s> por:</span>
					<strong>R$ 29,90</strong>
				</div>

				<div id='hero-cta'>
					<Button text="Comprar Versão Digital" icon="/icons/fa-arrow-right.svg" variant="style1" link="https://chk.eduzz.com/G92KY83XWE" outline="darkblue-outline"/>

					<small>📱 Acesso imediato por email</small>
				</div>
			</div>
		</main>
	)
}
