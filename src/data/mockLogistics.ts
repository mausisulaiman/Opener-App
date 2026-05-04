export interface ContactInfo {
  name: string;
  role: string;
  phone: string;
  email?: string;
  available?: string;
}
export interface ChecklistItem {
  id: string;
  task: string;
  completed: boolean;
  completedAt?: string;
  time?: string;
  assignedTo?: 'artist' | 'promoter' | 'venue';
}
export interface VenueAccess {
  loadInEntrance: string;
  parkingInfo: string;
  wifiNetwork?: string;
  wifiPassword?: string;
  greenRoomLocation?: string;
  bathroomLocation?: string;
  emergencyExits: string[];
}
export interface ShowLogistics {
  id: string;
  showId: string;

  // Contacts
  contacts: {
    venueManager: ContactInfo;
    soundEngineer: ContactInfo;
    stageManager: ContactInfo;
    promoter: ContactInfo;
    emergencyContact: ContactInfo;
  };

  // Venue Access
  venueAccess: VenueAccess;

  // Timeline
  timeline: {
    loadIn: string;
    soundCheck: string;
    doors: string;
    setTime: string;
    curfew?: string;
  };

  // Checklist
  checklist: ChecklistItem[];

  // Status Updates
  statusUpdates: {
    id: string;
    timestamp: string;
    message: string;
    author: string;
  }[];

  // Notes
  specialInstructions?: string;
  weatherAlert?: string;

  // Metadata
  createdAt: string;
  lastModified: string;
}
export const mockLogistics: ShowLogistics[] = [{
  id: 'log1',
  showId: 's1',
  contacts: {
    venueManager: {
      name: 'Tom Rodriguez',
      role: 'Venue Manager',
      phone: '+1 (512) 555-0301',
      email: 'tom@velvetlounge.com',
      available: '5:00 PM - 2:00 AM'
    },
    soundEngineer: {
      name: 'Marcus Johnson',
      role: 'Sound Engineer',
      phone: '+1 (512) 555-0302',
      email: 'marcus@velvetlounge.com',
      available: '5:30 PM onwards'
    },
    stageManager: {
      name: 'Lisa Chen',
      role: 'Stage Manager',
      phone: '+1 (512) 555-0303',
      available: '6:00 PM onwards'
    },
    promoter: {
      name: 'Red River Productions',
      role: 'Promoter',
      phone: '+1 (512) 555-0456',
      email: 'booking@redriverproductions.com',
      available: '24/7'
    },
    emergencyContact: {
      name: 'Austin Emergency Services',
      role: 'Emergency',
      phone: '911'
    }
  },
  venueAccess: {
    loadInEntrance: 'Rear entrance on 6th Street alley',
    parkingInfo: 'Free parking in back lot. Enter from alley. 10 spaces available.',
    wifiNetwork: 'VelvetLounge_Guest',
    wifiPassword: 'music2023',
    greenRoomLocation: 'Second floor, first door on left',
    bathroomLocation: 'Ground floor near bar, upstairs near green room',
    emergencyExits: ['Front entrance', 'Side exit stage left', 'Back door near load-in']
  },
  timeline: {
    loadIn: '18:00',
    soundCheck: '18:30',
    doors: '20:00',
    setTime: '20:30',
    curfew: '02:00'
  },
  checklist: [{
    id: 'cl1',
    task: 'Arrive at venue',
    completed: true,
    completedAt: '2023-11-15T17:55:00Z',
    time: '18:00',
    assignedTo: 'artist'
  }, {
    id: 'cl2',
    task: 'Load in gear',
    completed: true,
    completedAt: '2023-11-15T18:15:00Z',
    time: '18:00-18:15',
    assignedTo: 'artist'
  }, {
    id: 'cl3',
    task: 'Soundcheck',
    completed: true,
    completedAt: '2023-11-15T19:00:00Z',
    time: '18:30',
    assignedTo: 'artist'
  }, {
    id: 'cl4',
    task: 'Submit guest list to door',
    completed: true,
    completedAt: '2023-11-15T19:30:00Z',
    assignedTo: 'artist'
  }, {
    id: 'cl5',
    task: 'Final sound check',
    completed: true,
    completedAt: '2023-11-15T20:15:00Z',
    time: '20:15',
    assignedTo: 'venue'
  }, {
    id: 'cl6',
    task: 'Perform set',
    completed: true,
    completedAt: '2023-11-15T21:15:00Z',
    time: '20:30',
    assignedTo: 'artist'
  }, {
    id: 'cl7',
    task: 'Load out',
    completed: true,
    completedAt: '2023-11-15T22:00:00Z',
    assignedTo: 'artist'
  }],
  statusUpdates: [{
    id: 'su1',
    timestamp: '2023-11-15T17:55:00Z',
    message: 'Band arrived at venue',
    author: 'Arctic Monkeys Cover Band'
  }, {
    id: 'su2',
    timestamp: '2023-11-15T18:30:00Z',
    message: 'Soundcheck in progress',
    author: 'Marcus Johnson'
  }, {
    id: 'su3',
    timestamp: '2023-11-15T19:00:00Z',
    message: 'Soundcheck complete, sound is dialed in',
    author: 'Marcus Johnson'
  }, {
    id: 'su4',
    timestamp: '2023-11-15T20:00:00Z',
    message: 'Doors open, crowd filing in',
    author: 'Tom Rodriguez'
  }],
  specialInstructions: 'Parking lot gate code: 4521. Green room key available at bar.',
  createdAt: '2023-11-10T10:00:00Z',
  lastModified: '2023-11-15T22:00:00Z'
}, {
  id: 'log2',
  showId: 's2',
  contacts: {
    venueManager: {
      name: 'Rachel Green',
      role: 'Venue Manager',
      phone: '+1 (202) 555-0401',
      email: 'rachel@930.com',
      available: '4:00 PM - 3:00 AM'
    },
    soundEngineer: {
      name: 'James Wilson',
      role: 'FOH Engineer',
      phone: '+1 (202) 555-0402',
      email: 'james@930.com',
      available: '5:00 PM onwards'
    },
    stageManager: {
      name: 'Alex Kim',
      role: 'Stage Manager',
      phone: '+1 (202) 555-0403',
      available: '5:00 PM onwards'
    },
    promoter: {
      name: 'Sarah Jenkins',
      role: 'Promoter',
      phone: '+1 (202) 555-0200',
      email: 'sarah@promotions.com',
      available: '9:00 AM - 11:00 PM'
    },
    emergencyContact: {
      name: 'DC Emergency Services',
      role: 'Emergency',
      phone: '911'
    }
  },
  venueAccess: {
    loadInEntrance: 'Loading dock on V Street',
    parkingInfo: 'Street parking only. Arrive early. Loading zone available for 30 min.',
    wifiNetwork: '930Club_Artists',
    wifiPassword: 'livemusic930',
    greenRoomLocation: 'Second floor backstage',
    bathroomLocation: 'Backstage area, second floor',
    emergencyExits: ['Main entrance', 'Backstage exit', 'Side emergency door']
  },
  timeline: {
    loadIn: '17:00',
    soundCheck: '17:45',
    doors: '19:30',
    setTime: '20:00',
    curfew: '02:30'
  },
  checklist: [{
    id: 'cl8',
    task: 'Arrive at venue',
    completed: false,
    time: '17:00',
    assignedTo: 'artist'
  }, {
    id: 'cl9',
    task: 'Load in gear',
    completed: false,
    time: '17:00-17:30',
    assignedTo: 'artist'
  }, {
    id: 'cl10',
    task: 'Soundcheck',
    completed: false,
    time: '17:45',
    assignedTo: 'artist'
  }, {
    id: 'cl11',
    task: 'Submit guest list',
    completed: false,
    assignedTo: 'artist'
  }, {
    id: 'cl12',
    task: 'Dinner break',
    completed: false,
    time: '18:30-19:15',
    assignedTo: 'artist'
  }, {
    id: 'cl13',
    task: 'Final prep',
    completed: false,
    time: '19:45',
    assignedTo: 'artist'
  }, {
    id: 'cl14',
    task: 'Perform set',
    completed: false,
    time: '20:00',
    assignedTo: 'artist'
  }, {
    id: 'cl15',
    task: 'Load out',
    completed: false,
    assignedTo: 'artist'
  }],
  statusUpdates: [],
  specialInstructions: 'Catering provided in green room. Wireless mics available - check with James.',
  createdAt: '2023-11-20T14:00:00Z',
  lastModified: '2023-11-20T14:00:00Z'
}];
export function getLogisticsForShow(showId: string): ShowLogistics | undefined {
  return mockLogistics.find(l => l.showId === showId);
}
export function getCompletedTasksCount(logistics: ShowLogistics): number {
  return logistics.checklist.filter(item => item.completed).length;
}
export function getTotalTasksCount(logistics: ShowLogistics): number {
  return logistics.checklist.length;
}