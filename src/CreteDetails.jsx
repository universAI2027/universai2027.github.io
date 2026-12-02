import ArrowOutwardRounded from '@mui/icons-material/ArrowOutwardRounded';
import PhotoCarousel from './PhotoCarousel';
import { crete } from './content';

export default function CreteDetails() {
  return <div className="crete-details">
    <PhotoCarousel photos={crete.photos} subject="Crete" arrowsOnly />
    {crete.sections.map(({ title, paragraphs, links }) => <section className="content-section" key={title}>
      <h2>{title}</h2>
      {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      <div className="crete-links">{links.map(({ label, url }) => <a key={url} href={url} target="_blank" rel="noopener noreferrer">{label}<ArrowOutwardRounded fontSize="small" /></a>)}</div>
    </section>)}
  </div>;
}
