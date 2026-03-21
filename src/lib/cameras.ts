export type CameraType = 'wildlife' | 'fire' | 'ptz' | 'safety' | 'drone'
export type CameraStatus = 'live' | 'offline'

export interface Camera {
  id: number
  name: string
  lat: number
  lng: number
  type: CameraType
  status: CameraStatus
  lastSeen: string
  location: string
  feedId?: string
}

export const cameras: Camera[] = [
  {
    id: 1,
    name: 'Cape Town Wildlife Reserve',
    lat: -33.9,
    lng: 18.4,
    type: 'wildlife',
    status: 'live',
    lastSeen: '2 minutes ago',
    location: 'South Africa',
  },
  {
    id: 2,
    name: 'Serengeti National Park',
    lat: 2.3,
    lng: 34.8,
    type: 'wildlife',
    status: 'live',
    lastSeen: '1 minute ago',
    location: 'Tanzania',
  },
  {
    id: 3,
    name: 'California Wildfire Monitor',
    lat: 36.2,
    lng: -121.8,
    type: 'fire',
    status: 'live',
    lastSeen: 'now',
    location: 'California, USA',
  },
  {
    id: 4,
    name: 'New York City Safety Zone',
    lat: 40.7,
    lng: -74.0,
    type: 'safety',
    status: 'offline',
    lastSeen: '45 minutes ago',
    location: 'New York, USA',
  },
  {
    id: 5,
    name: 'Amazon Rainforest Wildlife',
    lat: -3.4,
    lng: -59.5,
    type: 'wildlife',
    status: 'live',
    lastSeen: '3 minutes ago',
    location: 'Brazil',
  },
  {
    id: 6,
    name: 'Australian Outback Fire Detection',
    lat: -25.3,
    lng: 133.8,
    type: 'fire',
    status: 'live',
    lastSeen: 'now',
    location: 'Australia',
  },
  {
    id: 7,
    name: 'Tokyo City Safety',
    lat: 35.7,
    lng: 139.7,
    type: 'ptz',
    status: 'live',
    lastSeen: '30 seconds ago',
    location: 'Japan',
  },
  {
    id: 8,
    name: 'London High Street PTZ',
    lat: 51.5,
    lng: -0.1,
    type: 'ptz',
    status: 'live',
    lastSeen: '15 seconds ago',
    location: 'United Kingdom',
  },
  {
    id: 9,
    name: 'Dubai Drone Surveillance',
    lat: 25.2,
    lng: 55.3,
    type: 'drone',
    status: 'live',
    lastSeen: 'now',
    location: 'UAE',
  },
  {
    id: 10,
    name: 'Sahara Desert Fire Pod',
    lat: 18.5,
    lng: 13.6,
    type: 'fire',
    status: 'live',
    lastSeen: '5 minutes ago',
    location: 'Niger',
  },
  {
    id: 11,
    name: 'Canadian Boreal Forest',
    lat: 60.0,
    lng: -95.0,
    type: 'wildlife',
    status: 'offline',
    lastSeen: '2 hours ago',
    location: 'Canada',
  },
  {
    id: 12,
    name: 'Singapore Harbor Safety',
    lat: 1.3,
    lng: 103.8,
    type: 'safety',
    status: 'live',
    lastSeen: '1 minute ago',
    location: 'Singapore',
  },
  {
    id: 13,
    name: 'Patagonia Drone Patrol',
    lat: -51.2,
    lng: -72.3,
    type: 'drone',
    status: 'live',
    lastSeen: '4 minutes ago',
    location: 'Argentina',
  },
  {
    id: 14,
    name: 'Mount Everest Expedition',
    lat: 27.988,
    lng: 86.925,
    type: 'wildlife',
    status: 'live',
    lastSeen: '7 minutes ago',
    location: 'Nepal',
  },
  {
    id: 15,
    name: 'Iceland Geothermal Fire Monitor',
    lat: 63.9,
    lng: -19.0,
    type: 'fire',
    status: 'offline',
    lastSeen: '30 minutes ago',
    location: 'Iceland',
  },
]

export const cameraTypeColors: Record<CameraType, string> = {
  wildlife: '#3b82f6',
  fire: '#ef4444',
  ptz: '#eab308',
  safety: '#10b981',
  drone: '#a855f7',
}

export const cameraTypeLabels: Record<CameraType, string> = {
  wildlife: '📸 Wildlife',
  fire: '🔥 Fire Pod',
  ptz: '🎮 PTZ',
  safety: '🛡️ Safety',
  drone: '🚁 Drone',
}
