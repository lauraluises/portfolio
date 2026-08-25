function Footer() {
  return (
    <footer id="contato">
      <h2 className="sr-only">Contato</h2>

      <div className="marquee marquee-titulo marquee-contato" aria-hidden="true">
        <div className="marquee-pista">
          <p>𔓘 Contato 𔓘</p>
          <p>𔓘 Contato 𔓘</p>
          <p>𔓘 Contato 𔓘</p>
          <p>𔓘 Contato 𔓘</p>
          <p>𔓘 Contato 𔓘</p>
          <p>𔓘 Contato 𔓘</p>
          <p>𔓘 Contato 𔓘</p>
          <p>𔓘 Contato 𔓘</p>
        </div>
      </div>

      <div className="contato-icones">
        <a href="mailto:laurassluise@gmail.com">
           <img src="./icone-gmail.jpg" alt="E-mail" />
         
        </a>
        <a href="https://www.linkedin.com/in/lauraluisesantana/" target="_blank" rel="noopener noreferrer">
          <img src="./linkedin-logo.png" alt="LinkedIn" />
        </a>
      </div>

      <p className="assinatura">feito por laura luise.</p>
      
    </footer>
  )
}

export default Footer