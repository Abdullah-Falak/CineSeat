import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api from '../utils/api';
import PageHeader from '../components/PageHeader';

const Cities = () => {
  const [params, setParams] = useSearchParams();
  const [cities, setCities] = useState([]);
  const selected = params.get('city') || '';

  useEffect(() => {
    api.get('/cities').then((res) => {
      const list = res.data.data.cities;
      setCities(list);
      if (!selected && list[0]) setParams({ city: list[0].name });
    }).catch(() => {});
  }, []);

  const city = cities.find((item) => item.name === selected) || cities[0];

  return (
    <div className="pb-16">
      <PageHeader kicker="Pakistan" title="Cities on CineSeat" text="Every city here has a cinema, a departure, or both. Open the hall list or the coaches leaving town." />
      <div className="max-w-7xl mx-auto px-4 mt-6 flex gap-2 overflow-x-auto">
        {cities.map((item) => (
          <button key={item.name} type="button" onClick={() => setParams({ city: item.name })} className={`shrink-0 px-4 py-2 rounded-full text-sm font-bold border ${city?.name === item.name ? 'bg-secondary text-dark border-secondary' : 'border-white/10'}`}>
            {item.name}
          </button>
        ))}
      </div>
      {city && (
        <div className="max-w-7xl mx-auto px-4 mt-8 grid lg:grid-cols-[1.2fr_0.8fr] gap-6">
          <section>
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-black">Cinemas in {city.name}</h2>
              <Link to={`/cinema?city=${encodeURIComponent(city.name)}`} className="text-sm font-bold text-secondary">See films</Link>
            </div>
            <div className="mt-4 space-y-3">
              {city.cinemas.length === 0 && <p className="text-gray-400">No hall is listed here yet. Coaches still stop in this city.</p>}
              {city.cinemas.map((cinema) => (
                <article key={cinema.id} className="rounded-2xl border border-white/10 p-4">
                  <h3 className="font-bold">{cinema.name}</h3>
                  <p className="text-sm text-gray-400">{cinema.area} · {cinema.screens} screens</p>
                </article>
              ))}
            </div>
          </section>
          <aside className="rounded-3xl bg-dark-card border border-white/10 p-6 h-fit">
            <h2 className="text-2xl font-black">Leave {city.name}</h2>
            <p className="text-sm text-gray-400 mt-2">{city.departures} scheduled departures.</p>
            <Link to={`/bus?from=${encodeURIComponent(city.name)}`} className="inline-block mt-5 bg-primary rounded-xl px-5 py-3 font-bold">Show coaches</Link>
          </aside>
        </div>
      )}
    </div>
  );
};

export default Cities;
