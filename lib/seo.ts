export const updateMetadata = ({
  title,
  description,
  imageUrl
}: {
  title: string;
  description: string;
  imageUrl?: string;
}) => {
  document.title = title;

  const setMetaContent = (selector: string, content: string) => {
    const element = document.querySelector(selector) as HTMLMetaElement | null;
    if (element) {
      element.content = content;
    }
  };

  setMetaContent('meta[name="description"]', description);
  setMetaContent('meta[property="og:title"]', title);
  setMetaContent('meta[property="og:description"]', description);
  setMetaContent('meta[name="twitter:title"]', title);
  setMetaContent('meta[name="twitter:description"]', description);
  
  if (imageUrl) {
    setMetaContent('meta[property="og:image"]', imageUrl);
    setMetaContent('meta[name="twitter:image"]', imageUrl);
  }
};
