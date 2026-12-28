import Footer from '../../components/Footer/Footer'
import Header from '../../components/Header/Header'
import WhatsAppWidget from '../../components/WhatsAppWidget/WhatsAppWidget'
import Projects from '../../components/Projects/Projects'
import HomeProjects from '../../components/HomeProjects/HomeProjects'
import usePageSeo from '../../hooks/usePageSeo'


function ProjectsPage() {
  usePageSeo('Projetos', 'Conheça os sistemas, sites e aplicativos criados pela SunSale System.');

  return (
    <>
      <Header />
      <HomeProjects />
      <Projects />
      <Footer />
      <WhatsAppWidget />
    </>
  )
}

export default ProjectsPage
