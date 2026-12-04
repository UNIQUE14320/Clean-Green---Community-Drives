export type UserRole = 'volunteer' | 'mentor' | 'admin';

export type VolunteerLevel = 'Bronze' | 'Silver' | 'Gold' | 'Green Pioneer';

export type LanguageCode = 'en' | 'hi' | 'mr';

export type TeamRole = 'cleaner' | 'guardian'; // Cleaners (Attackers) & Guardians (Defenders)

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  consentGiven: boolean; // "I agree to receive event reminders and let my mentor see my phone number."
  role: UserRole;
  assignedAreaId?: string; // For mentors: the single area they lead
  points: number;
  level: VolunteerLevel;
  completedDrivesCount: number;
  treesPlantedCount: number;
  treesAdoptedCount: number;
  treesAliveCount: number;
  hasCleanPlantProtectBadge: boolean; // Special badge for completing Clean + Plant + Protect cycle!
  noShowCount: number;
  registrationCount: number;
  isFlaggedNoShow: boolean;
  avatarUrl: string;
  preferredLanguage?: LanguageCode;
}

export interface TreeUpdate {
  id: string;
  treeId: string;
  date: string;
  photoUrl: string;
  notes: string;
  aliveCheck: boolean;
}

export interface TreeProfile {
  id: string;
  eventId: string;
  eventTitle: string;
  spotName: string;
  areaName: string;
  cityName: string;
  species: string; // Neem, Peepal, Karanj, Gulmohar, Banyan
  saplingSource: string; // Municipal Corporation, Forest Dept, NGO, Local Nursery
  treeGuardInstalled: boolean;
  plantedOn: string;
  adopterId?: string;
  adopterName?: string;
  adopterPhone?: string;
  aliveStatus: 'thriving' | 'needs_water' | 'dried';
  daysAlive: number;
  isBonusAwarded: boolean;
  photoUrl: string;
  updates: TreeUpdate[];
}

export interface City {
  id: string;
  name: string;
  state: string;
  district?: string;
  areas: Area[];
}

export interface Area {
  id: string;
  cityId: string;
  cityName: string;
  name: string;
  mentorId?: string;
  mentorName?: string;
  mentorPhone?: string;
  garbageHotspots: string[];
  commonSuppliesNeeded: string[];
}

export type EventType = 'clean' | 'plant';

export type EventLevel = 'area' | 'city' | 'heavy_dirt'; // Area drive (~15), City drive (~30), Heavy-dirt drive (~50)

export type RegistrationType = 'solo' | 'duo' | 'group';

export interface Attendee {
  id: string;
  userId: string;
  userName: string;
  userPhone: string;
  registrationType: RegistrationType;
  teamRole?: TeamRole; // 'cleaner' or 'guardian'
  groupCount: number;
  groupNames?: string[];
  registeredAt: string;
  checkInStart: boolean; // Start check (e.g. 8:00 AM)
  checkInEnd: boolean;   // End check (e.g. 10:30 AM)
  isWalkIn: boolean;
  pointsAwarded: number;
  status: 'registered' | 'cancelled' | 'attended' | 'no_show';
  suppliesBroughtBonus: boolean;
  userNoShowCount: number;
}

export interface EventDrive {
  id: string;
  title: string;
  type: EventType;
  cityId: string;
  cityName: string;
  areaId: string;
  areaName: string;
  specificSpot: string; // Society, corner, road, or spot
  date: string; // YYYY-MM-DD
  startTime: string; // e.g. "07:30 AM"
  endTime: string; // e.g. "10:00 AM"
  latitude: number;
  longitude: number;
  methodInstructions: string;
  suppliesRequired: string[];
  disposalPlan: string;
  permissionNote: string;
  mentorId: string;
  mentorName: string;
  mentorPhone: string;
  eventLevel: EventLevel;
  capacity: number;
  linkedEventId?: string; // Links plant drive to prior clean drive at the same spot
  status: 'upcoming' | 'in_progress' | 'completed' | 'approved' | 'cancelled';
  beforePhotoUrl?: string;
  afterPhotoUrl?: string;
  wasteCollectedKg?: number;
  saplingsPlantedCount?: number;
  attendees: Attendee[];
  proofSubmittedAt?: string;
  approvedAt?: string;
  suggestedPlantDate?: string;
}

export interface ImpactCertificate {
  id: string;
  volunteerId: string;
  volunteerName: string;
  eventId: string;
  eventTitle: string;
  eventType: EventType;
  eventDate: string;
  areaName: string;
  cityName: string;
  mentorName: string;
  pointsEarned: number;
  issueDate: string;
  verificationCode: string;
}
