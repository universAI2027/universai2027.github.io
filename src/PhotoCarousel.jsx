import { useState } from 'react';
import { Button, IconButton } from '@mui/material';
import ArrowBackRounded from '@mui/icons-material/ArrowBackRounded';
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded';
import PhotoCameraOutlined from '@mui/icons-material/PhotoCameraOutlined';

function CarouselPhoto({ photo, subject }) {
  const [failed, setFailed] = useState(false);
  if (photo.src && !failed) {
    const src = /^https?:\/\//.test(photo.src) ? photo.src : `${import.meta.env.BASE_URL}${photo.src.replace(/^\//, '')}`;
    return <img src={src} alt={photo.alt || photo.title} onError={() => setFailed(true)} />;
  }
  return <div className="venue-photo-placeholder">
    <PhotoCameraOutlined aria-hidden="true" />
    <strong>{photo.title}</strong>
    <span>{subject} photo coming soon</span>
  </div>;
}

export default function PhotoCarousel({ photos, subject, arrowsOnly = false }) {
  const [active, setActive] = useState(0);
  const label = subject.toLowerCase();
  const move = (direction) => setActive(index => (index + direction + photos.length) % photos.length);
  if (!photos.length) return null;
  return <section className="venue-gallery" aria-label={`${subject} photos`} aria-roledescription="carousel" onKeyDown={event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }
  }}>
    <div className="venue-photo-frame" role="group" aria-roledescription="slide" aria-label={`${active + 1} of ${photos.length}: ${photos[active].title}`}>
      <CarouselPhoto key={`${active}-${photos[active].src}`} photo={photos[active]} subject={subject} />
    </div>
    <div className="venue-gallery-controls">
      <IconButton aria-label={`Previous ${label} photo`} onClick={() => move(-1)} disabled={photos.length < 2}><ArrowBackRounded /></IconButton>
      <p className={arrowsOnly ? 'carousel-announcement' : undefined} aria-live="polite" aria-atomic="true"><strong>{photos[active].title}</strong><span>{active + 1} / {photos.length}</span></p>
      <IconButton aria-label={`Next ${label} photo`} onClick={() => move(1)} disabled={photos.length < 2}><ArrowForwardRounded /></IconButton>
    </div>
    {!arrowsOnly && <div className="venue-photo-selectors" aria-label={`Choose a ${label} photo`}>
      {photos.map((photo, index) => <Button key={index} aria-label={`Show photo ${index + 1}: ${photo.title}`} aria-pressed={active === index} onClick={() => setActive(index)}>
        {String(index + 1).padStart(2, '0')}<span>{photo.title}</span>
      </Button>)}
    </div>}
  </section>;
}
