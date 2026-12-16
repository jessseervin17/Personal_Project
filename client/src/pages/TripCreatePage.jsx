import TripEditor from '../components/TripEditor';
import { mockActivities } from '../data/mockData';

// Mock: a blank trip with two activities queued in local state.
const blankTrip = { id: 'new', name: '', location: '', startDate: '', endDate: '', description: '', activities: mockActivities.slice(0, 2) };

export default function TripCreatePage() {
  return <TripEditor mode="create" trip={blankTrip} />;
}
