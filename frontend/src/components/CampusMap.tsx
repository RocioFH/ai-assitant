import { useState, useEffect } from 'react';
import { getCampusLocations } from '../api/client';
import type { CampusLocation } from '../types';

export default function CampusMap() {
  const [locations, setLocations] = useState<CampusLocation[]>([]);
  const [selected, setSelected] = useState<CampusLocation | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchLocations() {
      try {
        const data = await getCampusLocations();
        setLocations(data);
      } catch (err) {
        console.error('Failed to fetch locations:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchLocations();
  }, []);

  if (loading) {
    return <div className="loading">Loading campus map...</div>;
  }

  const getIcon = (id: string): string => {
    const icons: Record<string, string> = {
      hr: '👥',
      it_support: '💻',
      badge_office: '🪪',
      nurse: '🏥',
      talent_team: '🌟',
      parking: '🅿️',
      odc1: '🔒',
      odc2: '🔒',
      trainee_area: '📚',
      cafeteria: '🍽️',
    };
    return icons[id] || '📍';
  };

  const getColor = (id: string): string => {
    const colors: Record<string, string> = {
      hr: '#4CAF50',
      it_support: '#2196F3',
      badge_office: '#FF9800',
      nurse: '#F44336',
      talent_team: '#9C27B0',
      parking: '#607D8B',
      odc1: '#795548',
      odc2: '#795548',
      trainee_area: '#00BCD4',
      cafeteria: '#FF5722',
    };
    return colors[id] || '#999';
  };

  return (
    <div className="map-container">
      <h2>🗺️ Tata 4 Campus Map</h2>
      <p className="map-subtitle">Click on any location to view details</p>

      <div className="campus-map">
        <svg viewBox="0 0 100 100" className="map-svg">
          {/* Campus boundary */}
          <rect x="2" y="2" width="96" height="96" rx="3" ry="3"
            fill="#f0f4f0" stroke="#ccc" strokeWidth="0.5" />

          {/* Main road */}
          <path d="M 50 95 L 50 5" stroke="#ddd" strokeWidth="1.5" strokeDasharray="2,1" />
          <path d="M 5 60 L 95 60" stroke="#ddd" strokeWidth="1.5" strokeDasharray="2,1" />

          {/* Building 1 (B1) */}
          <rect x="8" y="12" width="34" height="48" rx="2" ry="2"
            fill="#e3f2fd" stroke="#1976D2" strokeWidth="0.5" />
          <text x="25" y="10" textAnchor="middle" fontSize="3" fill="#1976D2" fontWeight="bold">
            Building 1 (B1)
          </text>

          {/* Building 2 (B2) */}
          <rect x="56" y="12" width="36" height="38" rx="2" ry="2"
            fill="#fce4ec" stroke="#c62828" strokeWidth="0.5" />
          <text x="74" y="10" textAnchor="middle" fontSize="3" fill="#c62828" fontWeight="bold">
            Building 2 (B2)
          </text>

          {/* Cafeteria building */}
          <rect x="35" y="48" width="22" height="16" rx="2" ry="2"
            fill="#fff3e0" stroke="#ef6c00" strokeWidth="0.5" />

          {/* Parking lot */}
          <rect x="60" y="65" width="32" height="20" rx="2" ry="2"
            fill="#eceff1" stroke="#607D8B" strokeWidth="0.5" />

          {/* Main entrance */}
          <rect x="38" y="85" width="24" height="10" rx="2" ry="2"
            fill="#fff8e1" stroke="#FF9800" strokeWidth="0.5" />
          <text x="50" y="92" textAnchor="middle" fontSize="2.5" fill="#FF9800">
            Main Entrance
          </text>

          {/* Location hotspots */}
          {locations.map((loc) => (
            <g
              key={loc.id}
              className="map-hotspot"
              onClick={() => setSelected(loc)}
              style={{ cursor: 'pointer' }}
            >
              <circle
                cx={loc.coordinates.x}
                cy={loc.coordinates.y}
                r="3.5"
                fill={getColor(loc.id)}
                opacity={selected?.id === loc.id ? 1 : 0.8}
                stroke={selected?.id === loc.id ? '#fff' : 'none'}
                strokeWidth="0.5"
              />
              <text
                x={loc.coordinates.x}
                y={loc.coordinates.y + 1}
                textAnchor="middle"
                fontSize="3"
                fill="white"
              >
                {getIcon(loc.id)}
              </text>
              <title>{loc.name}</title>
            </g>
          ))}

          {/* Legend */}
          <text x="5" y="98" fontSize="2" fill="#999">
            Click hotspots for details
          </text>
        </svg>
      </div>

      {/* Location popup */}
      {selected && (
        <div className="location-popup">
          <div className="popup-header">
            <h3>
              {getIcon(selected.id)} {selected.name}
            </h3>
            <button className="popup-close" onClick={() => setSelected(null)}>
              ✕
            </button>
          </div>
          <div className="popup-body">
            <div className="popup-detail">
              <strong>📍 Location:</strong> {selected.building} - {selected.floor}, {selected.room}
            </div>
            <div className="popup-detail">
              <strong>📝 Description:</strong> {selected.description}
            </div>
            <div className="popup-detail">
              <strong>🕐 Hours:</strong> {selected.hours}
            </div>
            <div className="popup-detail">
              <strong>📧 Contact:</strong> {selected.contact}
            </div>
          </div>
        </div>
      )}

      {/* Location list */}
      <div className="location-list">
        <h3>All Locations</h3>
        <div className="location-grid">
          {locations.map((loc) => (
            <button
              key={loc.id}
              className={`location-item ${selected?.id === loc.id ? 'active' : ''}`}
              onClick={() => setSelected(loc)}
            >
              <span className="loc-icon">{getIcon(loc.id)}</span>
              <span className="loc-name">{loc.name}</span>
              <span className="loc-building">{loc.building}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
