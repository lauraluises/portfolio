import { useState, useEffect } from 'react'

function Header() {
  const [visivel, setVisivel] = useState(false)

  useEffect(() => {
    function verificarScroll() {
      if (window.scrollY > window.innerHeight) {
        setVisivel(true)
      } else {
        setVisivel(false)
      }
    }

    window.addEventListener('scroll', verificarScroll)
    return () => window.removeEventListener('scroll', verificarScroll)
  }, [])

  return (
    <nav className={visivel ? 'header header-visivel' : 'header'}>
      <p>Laura's archive</p>
      <ul>
        <li><a href="#sobre">Sobre</a></li>
        <li><a href="#projetos">Projetos</a></li>
        <li><a href="#contato">Contato</a></li>
      </ul>
    </nav>
  )
}

export default Header