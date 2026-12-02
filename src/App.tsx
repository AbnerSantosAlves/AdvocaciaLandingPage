import { useEffect, useRef } from 'react'
import './App.css'
import Marcela from './assets/MarcelaSemcorte.png'
import logo from './assets/LogoMarcela.png'

function App() {
  const mainRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const main = mainRef.current
    if (!main) return

    const elements = main.querySelectorAll<HTMLElement>('.reveal')
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.12 },
    )

    elements.forEach((element, index) => {
      element.style.setProperty('--reveal-delay', `${(index % 4) * 80}ms`)
      observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <header className="site-header">
        <img src={logo} alt="Marcela Mamédio" className="site-header-logo" />

        <nav className="site-header-nav">
          <a href="#areas">Áreas</a>
          <a href="#sobre">Sobre</a>
          <a href="#como-atuamos">Como atuamos</a>
          <a href="#contato">Contato</a>
        </nav>

        <button className="button button-glow">Consulta</button>
      </header>

      <main ref={mainRef}>

        <section>
          <section className="hero">
            <div className="hero-content">
              <div className="hero-badge">
                <p>Advocacia Marcela Mamédio</p>
              </div>

              <p className="hero-title">
                Orientação jurídica com{' '}
                <span className="text-highlight">ética, técnica</span> e clareza.
              </p>

              <p className="hero-description">
                Atuação pautada no sigilo profissional, na análise técnica de cada
                situação e no respeito ao Código de Ética e Disciplina da OAB.
                Informação clara para que você compreenda seus direitos.
              </p>

              <div className="hero-actions">
                <button className="button button-glow">Entre em contato</button>
                <button className="button button-light">
                  Conteúdo informativo
                </button>
              </div>
            </div>

            <div className="hero-image reveal">
              <img src={Marcela} alt="Dr. Marcela Mamédio" />
            </div>
          </section>

          <section className="categories-section">
            <div className="categories-stats">
              <div className="categories-stat">
                <p className="categories-stat-value">Foco total</p>
                <p className="categories-stat-label">
                  na defesa dos seus direitos
                </p>
              </div>
              <div className="categories-stat">
                <p className="categories-stat-value">12</p>
                <p className="categories-stat-label">áreas de atuação</p>
              </div>
              <div className="categories-stat">
                <p className="categories-stat-value">100%</p>
                <p className="categories-stat-label">sigilo profissional</p>
              </div>
              <div className="categories-stat">
                <p className="categories-stat-value">2</p>
                <p className="categories-stat-label">
                  modalidades: presencial e online
                </p>
              </div>
            </div>
          </section>
        </section>


        <section className="practice-section" id="areas">
          <div className="reveal">
            <p className="section-eyebrow">Áreas de atuação</p>
            <p className="section-title">Campos do direito em que atuamos</p>
          </div>

          <div className="practice-cards">
            <div className="practice-card reveal">
              <div className="practice-card-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <circle cx="9" cy="8" r="3" />
                  <path d="M3.5 20a5.5 5.5 0 0 1 11 0" />
                  <circle cx="17" cy="9" r="2" />
                  <path d="M15.5 14.5a4.5 4.5 0 0 1 5 4.5" />
                </svg>
              </div>
              <p className="practice-card-title">Direito de familia</p>
              <p className="practice-card-description">
                Divórcio, guarda, alimentos, união estável, inventário e
                planejamento sucessório.
              </p>
              <p className="practice-card-tags">Direito Civil · Sucessões</p>
            </div>

            <div className="practice-card reveal">
              <div className="practice-card-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <rect x="3" y="7" width="18" height="14" rx="2" />
                  <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18m-11 0v2h4v-2" />
                </svg>
              </div>
              <p className="practice-card-title">Direito do Trabalho</p>
              <p className="practice-card-description">
                Relações de emprego, verbas rescisórias, jornada, e orientação
                preventiva a empresas.
              </p>
              <p className="practice-card-tags">Individual · Coletivo</p>
            </div>

            <div className="practice-card reveal">
              <div className="practice-card-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="m3 11 9-8 9 8M5 10v11h14V10M9 21v-7h6v7" />
                </svg>
              </div>
              <p className="practice-card-title">Direito do Imobiliário</p>
              <p className="practice-card-description">
                Compra e venda, locação, usucapião, regularização e análise
                documental de imóveis.
              </p>
              <p className="practice-card-tags">CDC · Contratos</p>
            </div>

            <div className="practice-card reveal">
              <div className="practice-card-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <p className="practice-card-title">Direito Previdenciário</p>
              <p className="practice-card-description">
                Benefícios do INSS, aposentadorias, revisões e planejamento
                previdenciário.
              </p>
              <p className="practice-card-tags">INSS · RPPS</p>
            </div>
          </div>
        </section>

        <section className="office-section" id="sobre">
          <div className="reveal">
            <div>
              <p className="section-eyebrow">O escritório</p>
              <p className="section-title">
                Técnica jurídica com atendimento próximo
              </p>
            </div>

            <div>
              <p className="section-description">
                Entendemos que cada questão jurídica envolve pessoas. Por isso,
                privilegiamos o diálogo, a ética e a busca por soluções
                adequadas a cada contexto, inclusive pela via consensual, quando
                cabível.
              </p>
              <p className="office-benefits">
                <span>Comunicação direta com o advogado responsável</span>
                <span>
                  Honorários definidos em contrato escrito, conforme a Tabela
                  da OAB
                </span>
                <span>Tratamento de dados conforme a LGPD</span>
                <span>
                  Atendimento presencial ou online, mediante agendamento
                </span>
              </p>
            </div>
          </div>

          <div className="office-credential reveal">
            <p className="credential-title">OAB</p>
            <p className="credential-description">
              Advogados regularmente inscritos e comprometidos com a ética
              profissional
            </p>
          </div>
        </section>

        <section className="method-section" id="como-atuamos">
          <div className="method-content">
            <header className="method-heading reveal">
              <p className="section-eyebrow">Como atuamos</p>
              <h2 className="method-title">Método de trabalho</h2>
              <p className="method-description">
                Etapas que organizam o atendimento a qualquer matéria.
              </p>
            </header>

            <div className="method-steps">
              <article className="method-card reveal">
                <span className="method-step-number">1</span>
                <h3 className="method-step-title">Escuta e contexto</h3>
                <p className="method-step-description">
                  Compreensão da situação, dos fatos e dos documentos
                  disponíveis.
                </p>
              </article>

              <article className="method-card reveal">
                <span className="method-step-number">2</span>
                <h3 className="method-step-title">Análise técnica</h3>
                <p className="method-step-description">
                  Estudo da legislação e da jurisprudência aplicáveis ao tema.
                </p>
              </article>

              <article className="method-card reveal">
                <span className="method-step-number">3</span>
                <h3 className="method-step-title">Orientação</h3>
                <p className="method-step-description">
                  Exposição dos caminhos jurídicos possíveis, com seus riscos
                  e limites.
                </p>
              </article>

              <article className="method-card reveal">
                <span className="method-step-number">4</span>
                <h3 className="method-step-title">Acompanhamento</h3>
                <p className="method-step-description">
                  Comunicação periódica e clara sobre o andamento das medidas
                  adotadas.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="information-section">
          <div className="reveal">
            <p className="section-eyebrow">Conteúdo informativo</p>
            <p className="section-title">Conheça os seus direitos</p>
            <p className="section-description">
              Informações de caráter educativo, com base na legislação vigente,
              para ajudar você a compreender questões jurídicas do dia a dia.
            </p>
          </div>

          <div className="information-cards">
            <div className="information-card reveal">
              <p className="section-eyebrow">Direito de Família</p>
              <p className="information-card-title">
                Guarda e convivência familiar
              </p>
              <p className="section-description">
                A definição de guarda e convivência deve considerar as
                necessidades da criança ou do adolescente e as circunstâncias
                de cada família.
              </p>
            </div>

            <div className="information-card reveal">
              <p className="section-eyebrow">Direito do Trabalho</p>
              <p className="information-card-title">
                Verbas na rescisão do contrato de trabalho
              </p>
              <p className="section-description">
                Os valores devidos no encerramento do vínculo variam conforme
                o tipo de rescisão, o contrato e as verbas acumuladas durante
                a relação de trabalho.
              </p>
            </div>

            <div className="information-card reveal">
              <p className="section-eyebrow">Direito Previdenciário</p>
              <p className="information-card-title">
                Planejamento para aposentadoria
              </p>
              <p className="section-description">
                A análise do histórico contributivo e das regras aplicáveis
                pode ajudar a identificar os requisitos e as possibilidades
                relacionados à aposentadoria.
              </p>
            </div>
          </div>
        </section>

        <section className="faq-section" id="duvidas">
          <div>
            <div className="reveal"><span className="section-eyebrow">Dúvidas frequentes</span>
              <h2 className="section-title">Perguntas comuns</h2>
            </div>
            <details className="reveal">
              <summary>Como posso entrar em contato com o escritório?</summary>
              <p className="section-description">Pelo formulário desta página, por e-mail ou telefone. Retornaremos a mensagem dentro do horário de
                funcionamento.</p>
            </details>
            <details className="reveal">
              <summary>As informações que eu enviar são sigilosas?</summary>
              <p className="section-description">Sim. O sigilo é dever do advogado e as informações são tratadas conforme a LGPD.</p>
            </details>
            <details className="reveal">
              <summary>Como são definidos os honorários?</summary>
              <p className="section-description">São ajustados em contrato escrito, observando a Tabela de Honorários da OAB e as particularidades de
                cada matéria.</p>
            </details>
            <details className="reveal">
              <summary>O atendimento pode ser online?</summary>
              <p className="section-description">Sim, por videoconferência, além do atendimento presencial mediante agendamento.</p>
            </details>
          </div>
        </section>

        
        <section className="contact-section" id="contato">
          <div className="contact-panel">
            <div className="contact-copy reveal">
              <p className="section-eyebrow">Contato</p>
              <h2 className="contact-title">Envie sua mensagem</h2>
              <p className="contact-description">
                Descreva brevemente o assunto. A equipe do escritório avaliará
                o contato e retornará dentro do horário de funcionamento.
              </p>
              <ul className="contact-details">
                <li>Atendimento presencial ou online, mediante agendamento</li>
                <li>
                  Atuação em Direito de Família, Trabalho, Imobiliário e
                  Previdenciário
                </li>
                <li>Tratamento das informações conforme o sigilo profissional e a LGPD</li>
              </ul>
            </div>

            <form
              className="contact-form reveal"
              onSubmit={(event) => event.preventDefault()}
            >
              <label className="visually-hidden" htmlFor="contact-name">
                Nome completo
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="Nome completo"
                autoComplete="name"
                required
              />

              <label className="visually-hidden" htmlFor="contact-phone">
                Telefone com DDD
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                placeholder="Telefone com DDD"
                autoComplete="tel"
                required
              />

              <label className="visually-hidden" htmlFor="contact-email">
                E-mail
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="E-mail"
                autoComplete="email"
                required
              />

              <label className="visually-hidden" htmlFor="contact-subject">
                Assunto
              </label>
              <select id="contact-subject" name="subject" defaultValue="" required>
                <option value="" disabled>
                  Assunto
                </option>
                <option value="familia">Direito de Família</option>
                <option value="trabalho">Direito do Trabalho</option>
                <option value="imobiliario">Direito Imobiliário</option>
                <option value="previdenciario">Direito Previdenciário</option>
                <option value="outro">Outro assunto</option>
              </select>

              <label className="contact-consent">
                <input type="checkbox" name="privacy-consent" required />
                <span>
                  Concordo com o tratamento dos meus dados para fins de contato,
                  conforme a LGPD.
                </span>
              </label>

              <button className="button button-glow contact-submit" type="submit">
                Enviar mensagem
              </button>
            </form>
          </div>
        </section>

        <footer className="site-footer">
            <p className="footer-text">
              © 2026 Marcela Mamédio · Este site tem caráter exclusivamente informativo, nos termos do Código de Ética e Disciplina e do Provimento 205/2021 da OAB, não representando promessa de resultado nem captação de clientela.
            </p>
        </footer>
      </main>
    </>
  )
}

export default App
