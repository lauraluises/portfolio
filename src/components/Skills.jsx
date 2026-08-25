function Skills() {
  return (
    <section id="skills">
      <h2 className="sr-only">Skills</h2>

      <div className="marquee marquee-titulo marquee-skills" aria-hidden="true">
        <div className="marquee-pista">
          <p>✿ Skills ✿</p>
          <p>✿ Skills ✿</p>
          <p>✿ Skills ✿</p>
          <p>✿ Skills ✿</p>
          <p>✿ Skills ✿</p>
          <p>✿ Skills ✿</p>
          <p>✿ Skills ✿</p>
          <p>✿ Skills ✿</p>
          <p>✿ Skills ✿</p>
          <p>✿ Skills ✿</p>
          <p>✿ Skills ✿</p>
        </div>
      </div>

      <div className="skills-lista">
        <div className="skill-item">
          <img src="./icone-figma.png" alt="Figma" />
          <p>Figma</p>
          <span>Iniciante</span>
        </div>

        <div className="skill-item">
          <img src="./icone-illustrator.webp" alt="Illustrator" />
          <p>Illustrator</p>
          <span>Intermediário</span>
        </div>

        <div className="skill-item">
          <img src="./icone-photoshop.png" alt="Photoshop" />
          <p>Photoshop</p>
          <span>Intermediário</span>
        </div>

        <div className="skill-item">
          <img src="./icone-blender.webp" alt="Blender" />
          <p>Blender</p>
          <span>Intermediário</span>
        </div>
        
        <div className="skill-item">
          <img src="./icone-canva.jpg" alt="Canva" />
          <p>Canva</p> 
          <span>Intermediário</span>
        </div>
          
          <div className="skill-item">
          <img src="./icone-fusion.png" alt="Fusion 360" />
          <p>Fusion 360</p>
          <span>Iniciante</span>
        </div>
        <div className="skill-item">
  <div className="skill-icone-generico">{'</>'}</div>
  <p>HTML/CSS/JS, React</p>
  <span>Iniciante</span>
</div>
      </div>
    </section>
  )
}

export default Skills