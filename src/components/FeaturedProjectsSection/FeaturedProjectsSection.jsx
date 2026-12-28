import React from 'react';
import styles from './FeaturedProjectsSection.module.css';
import { projetos } from '../../data/projetos';

const FeaturedProjectsSection = () => {
  return (
    <section className={styles['projects-section']} id="projetos">
      <div className={styles['projects-container']}>
        <h2 className={styles['projects-title']}>Nossos Projetos</h2>
        <div className={styles['projects-cards']}>
          {projetos.map((project, index) => (
            <div className={styles['projects-card']} key={index}>
              <img
                src={project.imagem}
                alt={project.nome}
                className={styles['projects-image']}
              />
              <h4>{project.nome}</h4>
              <p>{project.descricao}</p>
              <a
                href={`/projetos/${project.slug}`}
                className={styles['projects-button']}
              >
                Ver mais
                <img
                  src="/img/FeaturedProjectsSection_1_abrir.svg"
                  alt="Ícone Ver mais"
                  className={styles['projects-icon-button']}
                />
              </a>
            </div>
          ))}
        </div>
        <a href="/projetos" className={styles['projects-view-all']}>
          Ver todos os projetos
          <img
            src="/img/FeaturedProjectsSection_2_VerTodos.svg"
            alt="Ícone Ver todos os projetos"
            className={styles['projects-icon-svg']}
          />
        </a>
      </div>
    </section>
  );
};

export default FeaturedProjectsSection;
