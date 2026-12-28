import Footer from '../Footer/Footer';
import Header from '../Header/Header';
import WhatsAppWidget from '../WhatsAppWidget/WhatsAppWidget';
import usePageSeo from '../../hooks/usePageSeo';
import styles from './ContentPage.module.css';

const ContentPage = ({ title, description, children }) => {
  usePageSeo(title, description);

  return (
    <>
      <Header />
      <main className={styles['content-page']}>
        <h1>{title}</h1>
        {children}
      </main>
      <Footer />
      <WhatsAppWidget />
    </>
  );
};

export default ContentPage;
