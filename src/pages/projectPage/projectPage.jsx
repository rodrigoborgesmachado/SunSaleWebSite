import { Navigate, useParams } from 'react-router-dom';
import ContentPage from '../../components/ContentPage/ContentPage';
import { projetos } from '../../data/projetos';
import styles from './projectPage.module.css';

function ProjectPage() {
  const { slug } = useParams();
  const projeto = projetos.find((item) => item.slug === slug);

  if (!projeto) {
    return <Navigate to="/projetos" replace />;
  }

  return (
    <ContentPage title={projeto.nome} description={projeto.descricao}>
      <p>{projeto.descricao}</p>
      <img src={projeto.imagem} alt={projeto.nome} className={styles['project-image']} />
      {projeto.secoes.map((secao, index) => (
        <section key={index}>
          {secao.titulo && <h2>{secao.titulo}</h2>}
          {secao.paragrafos?.map((paragrafo) => <p key={paragrafo}>{paragrafo}</p>)}
          {secao.itens && (
            <ul>
              {secao.itens.map((item) => <li key={item}>{item}</li>)}
            </ul>
          )}
        </section>
      ))}
      <div className={styles['project-links']}>
        {projeto.links.map((link) => (
          <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">{link.nome}</a>
        ))}
      </div>
      <p><a href="/projetos">Ver todos os projetos</a></p>
    </ContentPage>
  );
}

export default ProjectPage;
