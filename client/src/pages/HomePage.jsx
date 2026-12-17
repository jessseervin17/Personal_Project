// import React from 'react';
import Button from 'react-bootstrap/Button';
import { Link } from 'react-router';
import TripCarousel from '../components/Carousel';
// import { mockTrips } from '../data/mockData';
import { useEffect } from 'react';
import { useOutletContext } from 'react-router';
import '../App.css';

const SearchIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" width="28" height="28" focusable="false">
    <circle cx="10" cy="10" r="6.5" fill="none" stroke="currentColor" strokeWidth="2.4" />
    <path d="M15 15l6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);

export default function HomePage() {

  const {trips, setTrips} = useOutletContext()

  // useEffect(()=>{
  //   console.log(typeof(trips), Array.isArray(trips), trips)
  // }, [])

  return (
    <main className="op-page op-home">
      <header className="op-home__hero">
        <h1 className="op-home__title">Outdoor Planner</h1>
        <div className="op-home__actions">
          <Button as={Link} to="/search" variant="primary" className="op-home__search">
            <SearchIcon />
            <span>Search weather and places for outdoor trips!</span>
          </Button>
          <Button as={Link} to="/trips/new" variant="outline-primary" size="lg" className="op-home__add">
            Add a trip
          </Button>
        </div>
      </header>

      <section className="op-home__trips" aria-labelledby="my-trips-heading">
        <h2 id="my-trips-heading" className="op-heading op-heading--center">My Trips</h2>
        {trips.length > 0 ? (
          <TripCarousel trips={trips} />
        ) : (
          <p className="op-empty">No trips yet. Add a trip to start planning.</p>
        )}
      </section>
    </main>
  );
}
