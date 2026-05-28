import { useState, useEffect } from 'react';
import { getWeeklyMenu, getBusSchedules } from '../api/client';
import type { WeekMenu, BusRoute } from '../types';

export default function ScheduleMenu() {
  const [menu, setMenu] = useState<WeekMenu | null>(null);
  const [busRoutes, setBusRoutes] = useState<BusRoute[]>([]);
  const [activeDay, setActiveDay] = useState(() => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const today = days[new Date().getDay()];
    return ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].includes(today)
      ? today
      : 'Monday';
  });
  const [activeTab, setActiveTab] = useState<'menu' | 'bus'>('menu');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [menuData, busData] = await Promise.all([
          getWeeklyMenu(),
          getBusSchedules(),
        ]);
        setMenu(menuData);
        setBusRoutes(busData);
      } catch (err) {
        console.error('Failed to fetch data:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return <div className="loading">Loading schedules...</div>;
  }

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  return (
    <div className="schedule-container">
      <div className="schedule-tabs">
        <button
          className={`tab-btn ${activeTab === 'menu' ? 'active' : ''}`}
          onClick={() => setActiveTab('menu')}
        >
          🍽️ Cafeteria Menu
        </button>
        <button
          className={`tab-btn ${activeTab === 'bus' ? 'active' : ''}`}
          onClick={() => setActiveTab('bus')}
        >
          🚌 Bus Schedule
        </button>
      </div>

      {activeTab === 'menu' && menu && (
        <div className="menu-section">
          <div className="day-selector">
            {days.map((day) => (
              <button
                key={day}
                className={`day-btn ${activeDay === day ? 'active' : ''}`}
                onClick={() => setActiveDay(day)}
              >
                {day.slice(0, 3)}
              </button>
            ))}
          </div>

          {menu[activeDay] && (
            <div className="day-menu">
              <h3>{activeDay}</h3>
              <div className="meal-cards">
                <div className="meal-card">
                  <h4>🌅 Breakfast</h4>
                  <ul>
                    {menu[activeDay].breakfast.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="meal-card">
                  <h4>☀️ Lunch</h4>
                  <ul>
                    {menu[activeDay].lunch.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="meal-card">
                  <h4>🍪 Snacks</h4>
                  <ul>
                    {menu[activeDay].snacks.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'bus' && (
        <div className="bus-section">
          {busRoutes.map((route) => (
            <div key={route.route_id} className="route-card">
              <h3>
                {route.route_id}: {route.name}
              </h3>
              <p className="frequency">{route.frequency}</p>
              <div className="stops">
                <strong>Stops:</strong>{' '}
                {route.stops.join(' → ')}
              </div>
              <div className="schedule-times">
                {route.schedule.morning && (
                  <div>
                    <strong>🌅 Morning:</strong>{' '}
                    {route.schedule.morning.join(', ')}
                  </div>
                )}
                {route.schedule.evening && (
                  <div>
                    <strong>🌆 Evening:</strong>{' '}
                    {route.schedule.evening.join(', ')}
                  </div>
                )}
                {route.schedule.all_day && (
                  <div>
                    <strong>🔄 All Day:</strong>{' '}
                    {route.schedule.all_day.join(', ')}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
