// Hardcoded sample data used while the UI is presentation-only.

export const mockActivities = [
  {
    id: 1,
    name: 'Sunrise paddle on the east arm',
    description:
      'Launch at the north ramp before 6:30 a.m. while the water is flat. Paddle the shoreline to the old cedar dock and back, about 5 miles.',
    equipment: 'Sea kayak, paddle, PFD, dry bag, headlamp',
  },
  {
    id: 2,
    name: 'Ridge hike to the lookout',
    description:
      'Moderate 6 mile loop with 1,400 ft of gain. Start early to beat the afternoon heat and carry lunch to eat at the summit.',
    equipment: 'Trail shoes, trekking poles, 2 L water, sun hat',
  },
  {
    id: 3,
    name: 'Campfire and stargazing',
    description: 'Fire ring at site 14. Check the burn ban status before leaving.',
    equipment: 'Camp chairs, firewood, star chart',
  },
];

export const mockTrips = [
  {
    id: 1,
    name: 'Sunrise paddle weekend',
    location: 'Lake Tahoe, California',
    startDate: '2027-06-12',
    endDate: '2027-06-14',
    description:
      'Two nights lakeside with friends. The plan is a dawn paddle each morning, a ridge hike on Saturday, and a long dinner by the fire. Reserve site 14 and bring the extra tarp in case the wind picks up.',
    activities: mockActivities,
  },
  {
    id: 2,
    name: 'Canyon rim backpacking',
    location: 'Zion National Park, Utah',
    startDate: '2027-04-03',
    endDate: '2027-04-06',
    description:
      'Three nights on the rim with a permit for the west side. Water is scarce, so plan caches and carry a filter.',
    activities: mockActivities.slice(1),
  },
  {
    id: 3,
    name: 'Trout opener',
    location: 'Madison River, Montana',
    startDate: '2027-05-21',
    endDate: '2027-05-21',
    description: 'One long day of wade fishing below the dam. Bring the 5 weight and a thermos.',
    activities: mockActivities.slice(0, 1),
  },
  {
    id: 4,
    name: 'Fall color loop',
    location: 'White Mountains, New Hampshire',
    startDate: '2027-10-02',
    endDate: '2027-10-04',
    description: 'Peak foliage drive and three short summit hikes.',
    activities: [],
  },
  {
    id: 5,
    name: 'Desert stargazing',
    location: 'Joshua Tree, California',
    startDate: '2027-11-13',
    endDate: '2027-11-14',
    description: 'New moon weekend. Dry camp, so pack all the water.',
    activities: mockActivities.slice(2),
  },
  {
    id: 6,
    name: 'Glacier day hikes',
    location: 'Glacier National Park, Montana',
    startDate: '2027-08-07',
    endDate: '2027-08-10',
    description: 'Base camp at Many Glacier with daily out and back hikes.',
    activities: mockActivities,
  },
  {
    id: 7,
    name: 'Coastal tide pools',
    location: 'Acadia, Maine',
    startDate: '2027-07-17',
    endDate: '2027-07-17',
    description: 'Low tide at 7:40 a.m. Bring water shoes.',
    activities: [],
  },
];

export const mockSavedPlaces = [
  { id: 1, name: 'Emerald Bay State Park', postalCode: '96142' },
  { id: 2, name: 'Zion Canyon Visitor Center', postalCode: '84767' },
  { id: 3, name: 'Madison River Fishing Access', postalCode: '59729' },
];

export const mockPlaceResults = [
  {
    id: 1,
    name: 'Lakeshore Kayak Launch',
    address: '1200 Marina Rd, Tahoe City, CA 96145',
    rating: 4.8,
    reviews: 1204,
    summary: 'Sheltered cove with rentals, a gentle ramp and early morning calm.',
  },
  {
    id: 2,
    name: 'Meeks Bay Beach and Boat Launch',
    address: '7941 Emerald Bay Rd, Tahoma, CA 96142',
    rating: 4.6,
    reviews: 862,
    summary: 'Long sandy shoreline with clear water and a free launch for small boats.',
  },
  {
    id: 3,
    name: 'Fallen Leaf Lake Boat Ramp',
    address: 'Fallen Leaf Rd, South Lake Tahoe, CA 96150',
    rating: 4.7,
    reviews: 410,
    summary: 'Quiet alpine lake with good paddling and trailheads close by.',
  },
];

export const mockWeatherResults = [
  { date: '2027-06-12', conditions: 'Sunny', high: 74, low: 45, precip: 0, wind: 6 },
  { date: '2027-06-13', conditions: 'Partly cloudy', high: 71, low: 44, precip: 10, wind: 11 },
  { date: '2027-06-14', conditions: 'Light rain', high: 63, low: 41, precip: 60, wind: 14 },
];

export function getTrip(id) {
  return mockTrips.find((t) => String(t.id) === String(id)) ?? mockTrips[0];
}

export function getActivity(trip, activityId) {
  return trip.activities.find((a) => String(a.id) === String(activityId)) ?? mockActivities[0];
}

export function formatTripDate(startDate, endDate) {
  const fmt = (iso) =>
    new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  return !endDate || endDate === startDate ? fmt(startDate) : `${fmt(startDate)} to ${fmt(endDate)}`;
}
