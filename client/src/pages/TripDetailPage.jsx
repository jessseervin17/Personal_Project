import { useParams } from 'react-router';
import TripEditor from '../components/TripEditor';
// import { getTrip } from '../data/mockData';

export default function TripDetailPage() {
  const { tripId } = useParams();
  return <TripEditor key={tripId} mode="update" trip={getTrip(tripId)} />;
}
