import { useState } from 'react'

function Projects() {
  const [imagemAmpliada, setImagemAmpliada] = useState(null)

  function ampliar(e) {
    setImagemAmpliada(e.target.src)
  }

  return (
    <section id="projetos">
      <h2 className="sr-only">Projetos</h2>

      <div className="marquee marquee-titulo marquee-projetos" aria-hidden="true">
        <div className="marquee-pista">
          <p>✿ Projetos ✿</p>
          <p>✿ Projetos ✿</p>
          <p>✿ Projetos ✿</p>
          <p>✿ Projetos ✿</p>
          <p>✿ Projetos ✿</p>
          <p>✿ Projetos ✿</p>
          <p>✿ Projetos ✿</p>
          <p>✿ Projetos ✿</p>
          <p>✿ Projetos ✿</p>
        </div>
      </div>

      <div>
        <h3>Design de Produto</h3>

        <article>
          <h4 className="sr-only">Suporte Taioba</h4>

          <img src="/taioba-capa1.png" alt="" className="projeto-imagem" />

          <div className="projeto-video-linha">
            <video autoPlay muted loop playsInline className="projeto-video">
              <source src="/taioba-controle360.mp4" type="video/mp4" />
            </video>
            <p>Esse controle foi meu primeiro contato com o Fusion 360, ainda no comecinho da curva de aprendizado. Modelei cada peça testando encaixe, proporção e como as formas conversavam entre si: o joystick, os botões, a curvatura da base. Fiz pensando na persona que iria utilizar o produto: uma pessoa idosa, que tem um apego pelo analógico, então por isso o controle tem poucos botões e tem funcionalidades claras e objetivas.</p>
          </div>

          <div className="projeto-prancha-linha">
            <img src="/prancha-taioba.png" alt="Prancha de apresentação do Suporte Taioba" className="projeto-prancha" />
            <p>Essa foi a prancha de apresentação do nosso projeto, fiz com tons neutros pra condizer com o estilo e conceito do produto, com as vistas do produto e como é o tamanho dele ao lado do manequin do tamanho da persona utilizada durante todo o projeto.</p>
          </div>

          <div className="sr-only">
            <p>Projeto feito em grupo na matéria principal do semestre no curso de Design, criado e projetado para a persona Hirayama do filme 'Perfect Days', é um apoio de leitura móvel.</p>
            <p>Projeto em grupo (4 integrantes) — envolvida desde a concepção do objeto, trabalhando o desenvolvimento da persona, passando pela modelagem 3D, até a execução do mockup em tamanho real.</p>
          </div>
        </article>
      </div>

      <div>
        <h3 className="sr-only">Modelagem 3D</h3>
        <img src="/lettering-modelagem3d.png" alt="Modelagem 3D" className="categoria-lettering" />

        <article>
          <h4 className="sr-only">Isaura</h4>

          <div className="isaura-midia">
            <p className="isaura-texto">Foi um trabalho feito na aula de Modelagem Digital, inspirado em um anel que já existia, que era da minha avó Isaura. Além da modelagem, o trabalho também consistia em fazer um cartaz publicitário acerca da peça modelada.</p>

            <img src="/isaura-poster.png" alt="" className="isaura-midia-item" />

            <video autoPlay muted loop playsInline className="isaura-midia-item">
              <source src="/isaura-modelagem-360.mp4" type="video/mp4" />
            </video>
          </div>

          <div className="sr-only">
            <p>Jóia feita no Blender, na matéria de Modelagem Digital, inspirada em um anel que já existe, que era da minha avó Isaura.</p>
          </div>
        </article>

        <div className="galeria-modelos-linha">
          <p>Outros trabalhos feitos na matéria de Modelagem Digital, a Hello Kitty foi meu primeiro contato com o Blender, e o quarto isométrico foi o trabalho final dessa matéria</p>

          <div className="galeria-modelos">
            <img src="/modelo-1.png" alt="Modelo 3D" onClick={ampliar} />
            <img src="/modelo-2.png" alt="Modelo 3D" onClick={ampliar} />
            <img src="/modelo-3.png" alt="Modelo 3D" onClick={ampliar} />
            <img src="/modelo-4.png" alt="Modelo 3D" onClick={ampliar} />
            <img src="/modelo-5.png" alt="Modelo 3D" onClick={ampliar} />
            <img src="/modelo-6.png" alt="Modelo 3D" onClick={ampliar} />
          </div>
        </div>
      </div>

      <div>
        <h3 className="sr-only">Design Gráfico</h3>

        <div className="marquee marquee-titulo-mini" aria-hidden="true">
          <div className="marquee-pista">
            <p>SUPER GRAPHIC ULTRA MODERN GIRL</p>
            <p>SUPER GRAPHIC ULTRA MODERN GIRL</p>
            <p>SUPER GRAPHIC ULTRA MODERN GIRL</p>
            <p>SUPER GRAPHIC ULTRA MODERN GIRL</p>
            <p>SUPER GRAPHIC ULTRA MODERN GIRL</p>
            <p>SUPER GRAPHIC ULTRA MODERN GIRL</p>
          </div>
        </div>

        <div className="galeria-graficos-linha">
          <p>Aqui são algumas das peças gráficas que desenvolvi desde o primeiro semestre no curso, a maioria são projetos pessoais e tem algumas imagens que são posts do instagram da FAUeD.</p>

          <div className="galeria-graficos">
            <img src="/grafico-1.png" alt="Peça gráfica" onClick={ampliar} />
            <img src="/grafico-2.png" alt="Peça gráfica" onClick={ampliar} />
            <img src="/grafico-3.png" alt="Peça gráfica" onClick={ampliar} />
            <img src="/grafico-4.png" alt="Peça gráfica" onClick={ampliar} />
            <img src="/grafico-5.png" alt="Peça gráfica" onClick={ampliar} />
            <img src="/grafico-6.png" alt="Peça gráfica" onClick={ampliar} />
            <img src="/grafico-7.png" alt="Peça gráfica" onClick={ampliar} />
            <img src="/grafico-8.png" alt="Peça gráfica" onClick={ampliar} />
            <img src="/grafico-9.png" alt="Peça gráfica" onClick={ampliar} />
          </div>
        </div>

        <div className="marquee marquee-titulo-mini" aria-hidden="true">
          <div className="marquee-pista">
            <p>SUPER GRAPHIC ULTRA MODERN GIRL</p>
            <p>SUPER GRAPHIC ULTRA MODERN GIRL</p>
            <p>SUPER GRAPHIC ULTRA MODERN GIRL</p>
            <p>SUPER GRAPHIC ULTRA MODERN GIRL</p>
            <p>SUPER GRAPHIC ULTRA MODERN GIRL</p>
            <p>SUPER GRAPHIC ULTRA MODERN GIRL</p>
          </div>
        </div>
      </div>

      {imagemAmpliada && (
        <div className="lightbox" onClick={() => setImagemAmpliada(null)}>
          <img src={imagemAmpliada} alt="" className="lightbox-imagem" />
        </div>
      )}

    </section>
  )
}

export default Projects