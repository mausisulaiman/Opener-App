export interface InputChannel {
  id: string;
  number: number;
  instrument: string;
  micType?: string;
  stand?: boolean;
  phantom48V?: boolean;
  notes?: string;
}
export interface MonitorMix {
  id: string;
  position: string;
  type: 'wedge' | 'IEM' | 'sidefill';
  channels: string[];
  notes?: string;
}
export interface BacklineItem {
  id: string;
  item: string;
  provided: 'venue' | 'artist' | 'rental';
  specifications?: string;
  notes?: string;
}
export interface HospitalityRequest {
  meals?: string;
  drinks?: string;
  greenRoom?: boolean;
  towels?: number;
  other?: string;
}
export interface TechRider {
  id: string;
  showId: string;
  artistId: string;
  artistName: string;

  // Basic Info
  bandSize: number;
  setupTime: number; // minutes
  changeoverTime: number; // minutes

  // Stage Requirements
  stageSize?: {
    width: number;
    depth: number;
    unit: 'feet' | 'meters';
  };

  // Inputs
  inputChannels: InputChannel[];
  totalInputs: number;

  // Monitors
  monitorMixes: MonitorMix[];

  // Backline
  backline: BacklineItem[];

  // Power
  powerRequirements?: string;

  // Lighting
  lightingRequirements?: string;

  // Hospitality
  hospitality?: HospitalityRequest;

  // Additional
  stagePlotUrl?: string;
  additionalNotes?: string;

  // Metadata
  createdAt: string;
  lastModified: string;
  version: number;
  status: 'draft' | 'submitted' | 'approved';
}
export const mockTechRiders: TechRider[] = [{
  id: 'tr1',
  showId: 's1',
  artistId: 'u1',
  artistName: 'Arctic Monkeys Cover Band',
  bandSize: 5,
  setupTime: 20,
  changeoverTime: 15,
  stageSize: {
    width: 20,
    depth: 16,
    unit: 'feet'
  },
  inputChannels: [{
    id: 'in1',
    number: 1,
    instrument: 'Kick Drum',
    micType: 'Shure Beta 52A or similar',
    stand: false,
    phantom48V: false
  }, {
    id: 'in2',
    number: 2,
    instrument: 'Snare Top',
    micType: 'Shure SM57',
    stand: false,
    phantom48V: false
  }, {
    id: 'in3',
    number: 3,
    instrument: 'Hi-Hat',
    micType: 'Condenser',
    stand: true,
    phantom48V: true
  }, {
    id: 'in4',
    number: 4,
    instrument: 'Bass DI',
    micType: 'Active DI',
    stand: false,
    phantom48V: false
  }, {
    id: 'in5',
    number: 5,
    instrument: 'Guitar 1 - Amp',
    micType: 'Shure SM57',
    stand: false,
    phantom48V: false
  }, {
    id: 'in6',
    number: 6,
    instrument: 'Guitar 2 - Amp',
    micType: 'Shure SM57',
    stand: false,
    phantom48V: false
  }, {
    id: 'in7',
    number: 7,
    instrument: 'Lead Vocal',
    micType: 'Shure SM58 or Beta 58A',
    stand: true,
    phantom48V: false
  }, {
    id: 'in8',
    number: 8,
    instrument: 'Backing Vocal',
    micType: 'Shure SM58',
    stand: true,
    phantom48V: false
  }],
  totalInputs: 8,
  monitorMixes: [{
    id: 'mon1',
    position: 'Downstage Center (Vocals)',
    type: 'wedge',
    channels: ['Lead Vocal', 'Backing Vocal', 'Kick', 'Snare'],
    notes: 'Hot mix with vocals up'
  }, {
    id: 'mon2',
    position: 'Stage Left (Guitar 1)',
    type: 'wedge',
    channels: ['Guitar 1', 'Bass', 'Kick', 'Lead Vocal']
  }, {
    id: 'mon3',
    position: 'Stage Right (Guitar 2)',
    type: 'wedge',
    channels: ['Guitar 2', 'Bass', 'Kick', 'Lead Vocal']
  }, {
    id: 'mon4',
    position: 'Drums',
    type: 'wedge',
    channels: ['Kick', 'Snare', 'Bass', 'Lead Vocal'],
    notes: 'Drummer needs loud mix'
  }],
  backline: [{
    id: 'bl1',
    item: 'Drum Kit',
    provided: 'venue',
    specifications: 'Standard 5-piece kit',
    notes: 'Artist provides cymbals, snare, and kick pedal'
  }, {
    id: 'bl2',
    item: 'Bass Amp',
    provided: 'venue',
    specifications: 'Ampeg SVT or similar, 4x10 cab minimum'
  }, {
    id: 'bl3',
    item: 'Guitar Amp 1',
    provided: 'artist',
    specifications: 'Fender Hot Rod Deluxe'
  }, {
    id: 'bl4',
    item: 'Guitar Amp 2',
    provided: 'artist',
    specifications: 'Marshall JCM800'
  }],
  powerRequirements: '2x 20A circuits for backline, 1x 15A for pedalboards',
  lightingRequirements: 'Standard rock lighting, some color washes preferred',
  hospitality: {
    meals: 'Hot meal for 5 people',
    drinks: 'Water, soft drinks, beer (12 pack)',
    greenRoom: true,
    towels: 5,
    other: 'Coffee would be appreciated'
  },
  additionalNotes: 'We travel with our own wireless systems. Please have stage clear 20 minutes before our set time for setup.',
  createdAt: '2023-10-25T10:00:00Z',
  lastModified: '2023-10-25T10:00:00Z',
  version: 1,
  status: 'submitted'
}, {
  id: 'tr2',
  showId: 's2',
  artistId: 'u1',
  artistName: 'Arctic Monkeys Cover Band',
  bandSize: 5,
  setupTime: 15,
  changeoverTime: 10,
  stageSize: {
    width: 24,
    depth: 20,
    unit: 'feet'
  },
  inputChannels: [{
    id: 'in9',
    number: 1,
    instrument: 'Kick Drum',
    micType: 'Shure Beta 52A',
    stand: false,
    phantom48V: false
  }, {
    id: 'in10',
    number: 2,
    instrument: 'Snare',
    micType: 'SM57',
    stand: false,
    phantom48V: false
  }, {
    id: 'in11',
    number: 3,
    instrument: 'Bass DI',
    micType: 'DI Box',
    stand: false,
    phantom48V: false
  }, {
    id: 'in12',
    number: 4,
    instrument: 'Guitar 1',
    micType: 'SM57',
    stand: false,
    phantom48V: false
  }, {
    id: 'in13',
    number: 5,
    instrument: 'Guitar 2',
    micType: 'SM57',
    stand: false,
    phantom48V: false
  }, {
    id: 'in14',
    number: 6,
    instrument: 'Lead Vocal',
    micType: 'Wireless (provided by venue)',
    stand: true,
    phantom48V: false
  }],
  totalInputs: 6,
  monitorMixes: [{
    id: 'mon5',
    position: 'Vocals',
    type: 'wedge',
    channels: ['Lead Vocal', 'Kick', 'Snare']
  }, {
    id: 'mon6',
    position: 'Drums',
    type: 'wedge',
    channels: ['Full Mix']
  }],
  backline: [{
    id: 'bl5',
    item: 'Full Backline',
    provided: 'venue',
    specifications: 'As per venue standard',
    notes: '9:30 Club provides excellent backline'
  }],
  hospitality: {
    meals: 'Catering provided by venue',
    drinks: 'Standard rider',
    greenRoom: true,
    towels: 5
  },
  additionalNotes: 'Venue is familiar with our setup. Standard rock show configuration.',
  createdAt: '2023-11-10T14:00:00Z',
  lastModified: '2023-11-10T14:00:00Z',
  version: 1,
  status: 'approved'
}];
export function getTechRiderForShow(showId: string): TechRider | undefined {
  return mockTechRiders.find(tr => tr.showId === showId);
}
export function getTechRidersForArtist(artistId: string): TechRider[] {
  return mockTechRiders.filter(tr => tr.artistId === artistId);
}