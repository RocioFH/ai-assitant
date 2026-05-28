export interface LoginResponse {
  message: string;
  employee_name: string;
  hint: string;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
  employee_name: string;
}

export interface CafeteriaDay {
  breakfast: string[];
  lunch: string[];
  snacks: string[];
}

export interface WeekMenu {
  [day: string]: CafeteriaDay;
}

export interface BusRoute {
  route_id: string;
  name: string;
  stops: string[];
  schedule: {
    morning?: string[];
    evening?: string[];
    all_day?: string[];
  };
  frequency: string;
}

export interface CampusLocation {
  id: string;
  name: string;
  building: string;
  floor: string;
  room: string;
  description: string;
  contact: string;
  hours: string;
  coordinates: {
    x: number;
    y: number;
  };
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
