import {
  mockWeatherResults,
} from '../../data/mockData';

export default function WeatherResults({ test, setTest }) {
  // setTest("WEATHER TEST")
  // console.log("WEATHER TEST", test)
  return (
    <div className="table-responsive">
      <table className="table op-table align-middle">
        <caption className="visually-hidden">Weather forecast for Lake Tahoe, 96142</caption>
        <thead>
          <tr>
            <th scope="col">Date</th>
            <th scope="col">Conditions</th>
            <th scope="col">High / low</th>
            <th scope="col">Rain chance</th>
            <th scope="col">Wind</th>
          </tr>
        </thead>
        <tbody>
          {mockWeatherResults.map((day) => (
            <tr key={day.date}>
              <th scope="row">{day.date}</th>
              <td>{day.conditions}</td>
              <td>{day.high}&deg; / {day.low}&deg;F</td>
              <td>{day.precip}%</td>
              <td>{day.wind} mph</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}