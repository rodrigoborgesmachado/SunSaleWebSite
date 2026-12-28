import { useEffect } from 'react';

const usePageSeo = (title, description) => {
  useEffect(() => {
    document.title = `${title} | SunSale System`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [title, description]);
};

export default usePageSeo;
