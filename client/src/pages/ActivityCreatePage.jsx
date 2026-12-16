import { useParams } from 'react-router';
import ActivityEditor from '../components/ActivityEditor';

export default function ActivityCreatePage() {
  const { tripId } = useParams();
  return <ActivityEditor mode="create" tripId={tripId} />;
}
