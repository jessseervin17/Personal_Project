import TripEditor from '../components/TripEditor';
// import { mockActivities } from '../data/mockData';
import { useOutletContext } from 'react-router';
import { ToastContainer } from 'react-toastify';

// Mock: a blank trip with two activities queued in local state.
// const blankTrip = { id: 'new', name: '', location: '', startDate: '', endDate: '', description: '', activities: mockActivities.slice(0, 2) };

export default function TripCreatePage() {
  const {trips, setTrips} = useOutletContext();
  const addTrip = (trip) => {
    setTrips([...trips, trip])
  }

  return (
    <>
      <TripEditor mode="create" addTrip={addTrip}/>
      <ToastContainer />
    </>
  )
}
