import { Button } from '@mui/material';
import ArrowOutwardRounded from '@mui/icons-material/ArrowOutwardRounded';
import PlaceOutlined from '@mui/icons-material/PlaceOutlined';
import { venue } from './content';
import PhotoCarousel from './PhotoCarousel';

export default function VenueDetails() {
  return <>
    <section className="venue-location" aria-labelledby="venue-name">
      <p className="eyebrow">{venue.rating}</p>
      <h2 id="venue-name">{venue.name}</h2>
      <address><PlaceOutlined aria-hidden="true" /><a href={venue.mapUrl} target="_blank" rel="noopener noreferrer">{venue.address}</a></address>
      <Button variant="contained" href={venue.mapUrl} target="_blank" rel="noopener noreferrer" endIcon={<ArrowOutwardRounded />}>Open in Google Maps</Button>
    </section>
    <PhotoCarousel photos={venue.photos} subject="Venue" />
  </>;
}
