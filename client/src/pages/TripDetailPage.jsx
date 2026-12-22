import { useParams, useOutletContext, useLoaderData } from 'react-router';
import TripEditor from '../components/TripEditor';
import { useEffect, useState } from 'react';
// import { } from '../utilities';
// import { getTrip } from '../data/mockData';
import Spinner from 'react-bootstrap/Spinner';

export default function TripDetailPage() {
  const { tripId } = useParams();
  const { trips, setTrips } = useOutletContext()
  const [trip, setTrip] = useState(useLoaderData())

  // let trip = {
  //   "name": "dummy",
  //   "location": "fake",
  //   "start_date":"none",
  //   "end_date": 1,
  //   "description": "sucks"
  // }


  // useEffect(()=>{
  //   let response= api.get(`trips/${Number(tripId)}/`)
  //     .then((response)=>{
  //       setTrip(response.data)
  //       console.log(response.data)
  //     })
  // }, [tripId])

  const updatingTrip = (tripObj) => {
    setTrips(trips.map((t)=>(
      t.id === tripObj.id ? tripObj : t
    )))
  }

  const removeTrip = (id) => {
    setTrips(trips.filter((t)=>(
      t.id !== id
    )))
  }

  // if (!(trip)){
  //   return <Spinner animation="border" />
  // }

  // const removeTrip = (rmTrip) => {
  //   setTrips(trips.filter((trip)=>trip!==rmTrip));
  // }
  return <TripEditor key={tripId} create={false} trip={trip} updatingTrip={updatingTrip} removeTrip={removeTrip}/>;
}
