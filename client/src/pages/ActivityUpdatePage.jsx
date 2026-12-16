import { useParams } from 'react-router';
import ActivityEditor from '../components/ActivityEditor';
import { getActivity, getTrip } from '../data/mockData';

export default function ActivityUpdatePage() {
  const { tripId, activityId } = useParams();
  const activity = getActivity(getTrip(tripId), activityId);
  return <ActivityEditor key={`${tripId}-${activityId}`} mode="update" tripId={tripId} activity={activity} />;
}
