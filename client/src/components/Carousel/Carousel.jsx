import { useEffect, useState } from 'react';
import Carousel from 'react-bootstrap/Carousel';
import TripCard from '../TripCard';
import '../../App.css';
// import { useOutletContext } from 'react-router';

// How many trip cards fit on one slide at the current viewport width.
function useCardsPerSlide() {
  const calc = () => (window.innerWidth >= 992 ? 3 : window.innerWidth >= 640 ? 2 : 1);
  const [count, setCount] = useState(calc);
  useEffect(() => {
    const onResize = () => setCount(calc());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return count;
}

const Arrow = ({ direction }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" width="28" height="28" focusable="false">
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      d={direction === 'prev' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}
    />
  </svg>
);

export default function TripCarousel({ trips }) {

  // const { trips } = useOutletContext()
  const perSlide = useCardsPerSlide();
  const slides = [];
  for (let i = 0; i < trips.length; i += perSlide) {
    slides.push(trips.slice(i, i + perSlide));
  }


  return (
    <Carousel
      className="op-carousel"
      interval={null}
      indicators={slides.length > 1}
      controls={slides.length > 1}
      prevIcon={<span className="op-carousel__arrow"><Arrow direction="prev" /></span>}
      nextIcon={<span className="op-carousel__arrow"><Arrow direction="next" /></span>}
      prevLabel="Previous trips"
      nextLabel="Next trips"
    >
      {slides.map((group, index) => (
        <Carousel.Item key={group[0].id}>
          <ul className="op-carousel__row" aria-label={`Trips ${index + 1} of ${slides.length}`}>
            {group.map((trip) => (
              <li key={trip.id}>
                <TripCard trip={trip} />
              </li>
            ))}
          </ul>
        </Carousel.Item>
      ))}
    </Carousel>
  );
}
