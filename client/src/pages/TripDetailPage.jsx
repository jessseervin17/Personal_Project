import { useParams, useOutletContext } from 'react-router';
import TripEditor from '../components/TripEditor';
import { useEffect, useState } from 'react';
import { api, getTrips } from '../utilities';
// import { getTrip } from '../data/mockData';

export default function TripDetailPage() {
  const { tripId } = useParams();
  const { trips, setTrips } = useOutletContext()
  // const [trip, setTrip] = useState()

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

  // const removeTrip = (rmTrip) => {
  //   setTrips(trips.filter((trip)=>trip!==rmTrip));
  // }
  return <TripEditor key={tripId} create={false} trip={trips.filter((t)=>t.id===Number(tripId))} updatingTrip={updatingTrip} removeTrip={removeTrip}/>;
}
