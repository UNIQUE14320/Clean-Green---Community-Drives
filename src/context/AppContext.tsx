import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  UserProfile,
  City,
  Area,
  EventDrive,
  Attendee,
  ImpactCertificate,
  RegistrationType,
  UserRole,
  VolunteerLevel,
  TreeProfile,
  TreeUpdate,
  TeamRole,
  LanguageCode,
} from '../types';
import {
  INITIAL_CITIES,
  INITIAL_USERS,
  INITIAL_EVENTS,
  INITIAL_CERTIFICATES,
  INITIAL_TREES,
} from '../data/seedData';
import { TRANSLATIONS } from '../utils/i18n';

interface AppContextType {
  currentUser: UserProfile;
  users: UserProfile[];
  cities: City[];
  events: EventDrive[];
  certificates: ImpactCertificate[];
  selectedCityId: string;
  setSelectedCityId: (cityId: string) => void;
  selectedAreaId: string | null;
  setSelectedAreaId: (areaId: string | null) => void;
  selectedFilterType: 'all' | 'clean' | 'plant';
  setSelectedFilterType: (type: 'all' | 'clean' | 'plant') => void;
  // Auth & Profile
  loginAsUser: (userId: string) => void;
  quickSwitchRole: (role: UserRole) => void;
  simulateGoogleSignIn: (email: string, name: string) => void;
  updateProfile: (name: string, phone: string, consentGiven: boolean) => void;
  // Volunteer Actions
  registerForEvent: (
    eventId: string,
    registrationType: RegistrationType,
    teamRole: TeamRole,
    groupCount: number,
    groupNames?: string[]
  ) => { success: boolean; message: string };
  cancelRegistration: (eventId: string) => void;
  // Tree Adoption & Survival Actions (Version 2)
  trees: TreeProfile[];
  adoptTree: (treeId: string) => void;
  addTreeUpdate: (treeId: string, photoUrl: string, notes: string, aliveCheck: boolean) => void;
  // Localization
  currentLanguage: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: string) => string;
  // Mentor Actions
  createEvent: (
    eventData: Omit<
      EventDrive,
      'id' | 'status' | 'attendees' | 'wasteCollectedKg' | 'saplingsPlantedCount'
    >
  ) => EventDrive;
  updateAttendance: (eventId: string, updatedAttendees: Attendee[]) => void;
  addWalkInAttendee: (
    eventId: string,
    name: string,
    phone: string,
    registrationType: RegistrationType
  ) => void;
  submitEventProof: (
    eventId: string,
    beforePhotoUrl: string,
    afterPhotoUrl: string,
    wasteKg: number,
    treesCount: number
  ) => void;
  approveEvent: (eventId: string) => void;
  suggestLinkedPlantDrive: (cleanEventId: string, plantDate?: string) => EventDrive | null;
  // Admin Actions
  addCity: (name: string, state: string, district?: string) => void;
  addArea: (
    cityId: string,
    areaName: string,
    hotspots: string[],
    supplies: string[]
  ) => void;
  assignMentorToArea: (areaId: string, mentorUserId: string) => void;
  registerNewMentor: (
    name: string,
    email: string,
    phone: string,
    areaId: string
  ) => void;
  // UI helpers
  currentCity: City;
  activeAreas: Area[];
  userUpcomingDrives: EventDrive[];
  getUserCertificates: (userId: string) => ImpactCertificate[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY = 'cleangreen_state_v1';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load saved state or use initial seed
  const [users, setUsers] = useState<UserProfile[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_users`);
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [cities, setCities] = useState<City[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_cities`);
    return saved ? JSON.parse(saved) : INITIAL_CITIES;
  });

  const [events, setEvents] = useState<EventDrive[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_events`);
    return saved ? JSON.parse(saved) : INITIAL_EVENTS;
  });

  const [certificates, setCertificates] = useState<ImpactCertificate[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_certs`);
    return saved ? JSON.parse(saved) : INITIAL_CERTIFICATES;
  });

  const [trees, setTrees] = useState<TreeProfile[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_trees`);
    return saved ? JSON.parse(saved) : INITIAL_TREES;
  });

  const [currentLanguage, setCurrentLanguage] = useState<LanguageCode>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_lang`);
    return (saved as LanguageCode) || 'en';
  });

  // Current logged in user (defaults to Volunteer Shubham Gawade)
  const [currentUserId, setCurrentUserId] = useState<string>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_current_user_id`);
    return saved || 'user-volunteer-1';
  });

  const [selectedCityId, setSelectedCityId] = useState<string>('city-daund');
  const [selectedAreaId, setSelectedAreaId] = useState<string | null>(null);
  const [selectedFilterType, setSelectedFilterType] = useState<'all' | 'clean' | 'plant'>('all');

  // Persistence effects
  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_users`, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_cities`, JSON.stringify(cities));
  }, [cities]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_events`, JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_certs`, JSON.stringify(certificates));
  }, [certificates]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_trees`, JSON.stringify(trees));
  }, [trees]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_lang`, currentLanguage);
  }, [currentLanguage]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_current_user_id`, currentUserId);
  }, [currentUserId]);

  const setLanguage = (lang: LanguageCode) => {
    setCurrentLanguage(lang);
  };

  const t = (key: string): string => {
    return TRANSLATIONS[currentLanguage]?.[key] || TRANSLATIONS.en[key] || key;
  };

  const currentUser = users.find((u) => u.id === currentUserId) || users[0] || INITIAL_USERS[0];

  const currentCity = cities.find((c) => c.id === selectedCityId) || cities[0] || INITIAL_CITIES[0];
  const activeAreas = currentCity.areas || [];

  // Helper to recompute level based on drives attended
  const calculateLevel = (drives: number): VolunteerLevel => {
    if (drives >= 25) return 'Green Pioneer';
    if (drives >= 15) return 'Gold';
    if (drives >= 5) return 'Silver';
    return 'Bronze';
  };

  const loginAsUser = (userId: string) => {
    const user = users.find((u) => u.id === userId);
    if (user) {
      setCurrentUserId(user.id);
    }
  };

  const quickSwitchRole = (role: UserRole) => {
    const target = users.find((u) => u.role === role);
    if (target) {
      setCurrentUserId(target.id);
    }
  };

  const simulateGoogleSignIn = (email: string, name: string) => {
    let existing = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!existing) {
      const newUser: UserProfile = {
        id: `user-${Date.now()}`,
        name: name || 'Community Volunteer',
        email,
        phone: '',
        consentGiven: false,
        role: 'volunteer',
        points: 0,
        level: 'Bronze',
        completedDrivesCount: 0,
        treesPlantedCount: 0,
        treesAdoptedCount: 0,
        treesAliveCount: 0,
        hasCleanPlantProtectBadge: false,
        noShowCount: 0,
        registrationCount: 0,
        isFlaggedNoShow: false,
        avatarUrl: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}`,
      };
      setUsers((prev) => [...prev, newUser]);
      setCurrentUserId(newUser.id);
    } else {
      setCurrentUserId(existing.id);
    }
  };

  const updateProfile = (name: string, phone: string, consentGiven: boolean) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === currentUser.id
          ? {
              ...u,
              name: name.trim() || u.name,
              phone: phone.trim(),
              consentGiven,
            }
          : u
      )
    );
  };

  // Volunteer Registers for an Event with Team Role ('cleaner' vs 'guardian')
  const registerForEvent = (
    eventId: string,
    registrationType: RegistrationType,
    teamRole: TeamRole = 'cleaner',
    groupCount: number = 1,
    groupNames?: string[]
  ): { success: boolean; message: string } => {
    const targetEvent = events.find((e) => e.id === eventId);
    if (!targetEvent) {
      return { success: false, message: 'Event not found.' };
    }

    const alreadyRegistered = targetEvent.attendees.some(
      (a) => a.userId === currentUser.id && a.status === 'registered'
    );
    if (alreadyRegistered) {
      return { success: false, message: 'You are already registered for this drive.' };
    }

    // Check capacity
    const currentAttendeeCount = targetEvent.attendees
      .filter((a) => a.status === 'registered')
      .reduce((sum, a) => sum + (a.groupCount || 1), 0);

    if (currentAttendeeCount + groupCount > targetEvent.capacity) {
      return {
        success: false,
        message: `Only ${Math.max(0, targetEvent.capacity - currentAttendeeCount)} spots remaining.`,
      };
    }

    const newAttendee: Attendee = {
      id: `att-${Date.now()}`,
      userId: currentUser.id,
      userName: currentUser.name,
      userPhone: currentUser.phone || 'Phone Not Provided',
      registrationType,
      teamRole,
      groupCount,
      groupNames: groupNames || [currentUser.name],
      registeredAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
      checkInStart: false,
      checkInEnd: false,
      isWalkIn: false,
      pointsAwarded: 0,
      status: 'registered',
      suppliesBroughtBonus: false,
      userNoShowCount: currentUser.noShowCount,
    };

    setEvents((prev) =>
      prev.map((e) =>
        e.id === eventId
          ? { ...e, attendees: [...e.attendees, newAttendee] }
          : e
      )
    );

    // Update user registration count
    setUsers((prev) =>
      prev.map((u) =>
        u.id === currentUser.id
          ? { ...u, registrationCount: u.registrationCount + 1 }
          : u
      )
    );

    return {
      success: true,
      message: `Successfully registered as ${teamRole === 'guardian' ? 'Guardian (Defender)' : 'Cleaner'} for "${targetEvent.title}"!`,
    };
  };

  // Volunteer / Guardian Adopts a Planted Sapling
  const adoptTree = (treeId: string) => {
    setTrees((prev) =>
      prev.map((t) =>
        t.id === treeId
          ? {
              ...t,
              adopterId: currentUser.id,
              adopterName: currentUser.name,
              adopterPhone: currentUser.phone,
            }
          : t
      )
    );

    setUsers((prev) =>
      prev.map((u) =>
        u.id === currentUser.id
          ? {
              ...u,
              treesAdoptedCount: u.treesAdoptedCount + 1,
              points: u.points + 20, // +20 points for adopting sapling
            }
          : u
      )
    );
  };

  // Guardian Uploads Weekly Photo & Survival Check
  const addTreeUpdate = (
    treeId: string,
    photoUrl: string,
    notes: string,
    aliveCheck: boolean
  ) => {
    const newUpdate: TreeUpdate = {
      id: `upd-${Date.now()}`,
      treeId,
      date: new Date().toISOString().slice(0, 10),
      photoUrl,
      notes,
      aliveCheck,
    };

    setTrees((prev) =>
      prev.map((tree) => {
        if (tree.id !== treeId) return tree;

        const newDaysAlive = tree.daysAlive + 7;
        const willAwardBonus = newDaysAlive >= 30 && !tree.isBonusAwarded && aliveCheck;

        if (willAwardBonus) {
          // Award 30-day survival bonus (+50 points) and unlock Clean-Plant-Protect Tri-Stewardship badge!
          setUsers((prevUsers) =>
            prevUsers.map((u) =>
              u.id === tree.adopterId
                ? {
                    ...u,
                    points: u.points + 50,
                    hasCleanPlantProtectBadge: true,
                    treesAliveCount: u.treesAliveCount + 1,
                  }
                : u
            )
          );
        }

        return {
          ...tree,
          daysAlive: newDaysAlive,
          aliveStatus: aliveCheck ? 'thriving' : 'needs_water',
          isBonusAwarded: tree.isBonusAwarded || willAwardBonus,
          updates: [...tree.updates, newUpdate],
        };
      })
    );
  };

  // Volunteer Cancels Registration
  const cancelRegistration = (eventId: string) => {
    setEvents((prev) =>
      prev.map((e) => {
        if (e.id !== eventId) return e;
        return {
          ...e,
          attendees: e.attendees.map((a) =>
            a.userId === currentUser.id && a.status === 'registered'
              ? { ...a, status: 'cancelled' as const }
              : a
          ),
        };
      })
    );
  };

  // Mentor Creates New Event
  const createEvent = (
    eventData: Omit<
      EventDrive,
      'id' | 'status' | 'attendees' | 'wasteCollectedKg' | 'saplingsPlantedCount'
    >
  ): EventDrive => {
    const newEvent: EventDrive = {
      ...eventData,
      id: `event-${Date.now()}`,
      status: 'upcoming',
      wasteCollectedKg: 0,
      saplingsPlantedCount: eventData.type === 'plant' ? 10 : 0,
      attendees: [],
    };

    setEvents((prev) => [newEvent, ...prev]);
    return newEvent;
  };

  // Mentor Updates Attendance
  const updateAttendance = (eventId: string, updatedAttendees: Attendee[]) => {
    setEvents((prev) =>
      prev.map((e) =>
        e.id === eventId
          ? {
              ...e,
              attendees: updatedAttendees,
              status: e.status === 'upcoming' ? 'in_progress' : e.status,
            }
          : e
      )
    );
  };

  // Mentor Adds Walk-in Attendee
  const addWalkInAttendee = (
    eventId: string,
    name: string,
    phone: string,
    registrationType: RegistrationType
  ) => {
    const newWalkIn: Attendee = {
      id: `att-walkin-${Date.now()}`,
      userId: `walkin-${Date.now()}`,
      userName: `${name.trim()} (Walk-in)`,
      userPhone: phone.trim() || 'N/A',
      registrationType,
      groupCount: registrationType === 'duo' ? 2 : 1,
      registeredAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
      checkInStart: true,
      checkInEnd: true,
      isWalkIn: true,
      pointsAwarded: 50,
      status: 'attended',
      suppliesBroughtBonus: false,
      userNoShowCount: 0,
    };

    setEvents((prev) =>
      prev.map((e) =>
        e.id === eventId ? { ...e, attendees: [...e.attendees, newWalkIn] } : e
      )
    );
  };

  // Mentor Submits Proof & Attendance
  const submitEventProof = (
    eventId: string,
    beforePhotoUrl: string,
    afterPhotoUrl: string,
    wasteKg: number,
    treesCount: number
  ) => {
    const targetEvent = events.find((e) => e.id === eventId);
    if (!targetEvent) return;

    // Suggest planting date 3 days later
    const eventDateObj = new Date(targetEvent.date);
    eventDateObj.setDate(eventDateObj.getDate() + 3);
    const suggestedPlantDate = eventDateObj.toISOString().slice(0, 10);

    setEvents((prev) =>
      prev.map((e) =>
        e.id === eventId
          ? {
              ...e,
              beforePhotoUrl,
              afterPhotoUrl,
              wasteCollectedKg: wasteKg,
              saplingsPlantedCount: treesCount,
              proofSubmittedAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
              status: 'completed',
              suggestedPlantDate,
            }
          : e
      )
    );

    // Auto-approve completed drive (or admin can approve)
    // To provide instant gratification and reliable testing, we also trigger approveEvent
    setTimeout(() => {
      approveEvent(eventId);
    }, 400);
  };

  // Admin or System Approves Event & Releases Points + Certificates
  const approveEvent = (eventId: string) => {
    setEvents((prevEvents) => {
      const targetEvent = prevEvents.find((e) => e.id === eventId);
      if (!targetEvent || targetEvent.status === 'approved') return prevEvents;

      const newCerts: ImpactCertificate[] = [];
      const userPointsMap: Record<string, { points: number; attended: boolean; noShow: boolean }> = {};

      // Process each attendee
      const updatedAttendees = targetEvent.attendees.map((att) => {
        // Full points ONLY if marked present at BOTH start and end checks
        const attendedFully = att.checkInStart && att.checkInEnd;
        let points = 0;

        if (attendedFully) {
          const basePoints = targetEvent.type === 'clean' ? 50 : 40;
          const bonus = att.suppliesBroughtBonus ? 15 : 0;
          points = basePoints + bonus;

          // Generate certificate for attended volunteer
          const cert: ImpactCertificate = {
            id: `cert-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
            volunteerId: att.userId,
            volunteerName: att.userName.replace(' (Walk-in)', ''),
            eventId: targetEvent.id,
            eventTitle: targetEvent.title,
            eventType: targetEvent.type,
            eventDate: targetEvent.date,
            areaName: targetEvent.areaName,
            cityName: targetEvent.cityName,
            mentorName: targetEvent.mentorName,
            pointsEarned: points,
            issueDate: new Date().toISOString().slice(0, 10),
            verificationCode: `CG-${targetEvent.cityName.toUpperCase()}-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`,
          };
          newCerts.push(cert);

          userPointsMap[att.userId] = {
            points,
            attended: true,
            noShow: false,
          };

          return {
            ...att,
            status: 'attended' as const,
            pointsAwarded: points,
          };
        } else {
          // If registered but didn't attend fully, record as no_show
          const isNoShow = att.status === 'registered' && !att.isWalkIn;
          userPointsMap[att.userId] = {
            points: 0,
            attended: false,
            noShow: isNoShow,
          };

          return {
            ...att,
            status: isNoShow ? ('no_show' as const) : att.status,
            pointsAwarded: 0,
          };
        }
      });

      // Update certificates in state
      if (newCerts.length > 0) {
        setCertificates((prev) => [...newCerts, ...prev]);
      }

      // Update users' points, drives count, levels, and no-show stats
      setUsers((prevUsers) =>
        prevUsers.map((u) => {
          const stat = userPointsMap[u.id];
          const isMentor = u.id === targetEvent.mentorId;
          const mentorBonusPoints = isMentor ? 80 : 0;

          if (stat || isMentor) {
            const addedPoints = (stat ? stat.points : 0) + mentorBonusPoints;
            const newCompleted = stat?.attended || isMentor ? u.completedDrivesCount + 1 : u.completedDrivesCount;
            const newTrees =
              targetEvent.type === 'plant' && (stat?.attended || isMentor)
                ? u.treesPlantedCount + 3
                : u.treesPlantedCount;
            const newNoShow = stat?.noShow ? u.noShowCount + 1 : u.noShowCount;
            const newLevel = calculateLevel(newCompleted);
            const isFlagged = newNoShow >= 2 && newNoShow / Math.max(1, u.registrationCount) >= 0.35;

            return {
              ...u,
              points: u.points + addedPoints,
              completedDrivesCount: newCompleted,
              treesPlantedCount: newTrees,
              noShowCount: newNoShow,
              level: newLevel,
              isFlaggedNoShow: isFlagged,
            };
          }
          return u;
        })
      );

      return prevEvents.map((e) =>
        e.id === eventId
          ? {
              ...e,
              status: 'approved' as const,
              approvedAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
              attendees: updatedAttendees,
            }
          : e
      );
    });
  };

  // Suggest and instantiate linked tree planting drive after clean event is done
  const suggestLinkedPlantDrive = (cleanEventId: string, customPlantDate?: string): EventDrive | null => {
    const cleanEvent = events.find((e) => e.id === cleanEventId);
    if (!cleanEvent) return null;

    const plantDate = customPlantDate || cleanEvent.suggestedPlantDate || cleanEvent.date;

    const plantEvent: EventDrive = {
      id: `event-plant-${Date.now()}`,
      title: `Urban Afforestation: Green Cover at ${cleanEvent.specificSpot}`,
      type: 'plant',
      cityId: cleanEvent.cityId,
      cityName: cleanEvent.cityName,
      areaId: cleanEvent.areaId,
      areaName: cleanEvent.areaName,
      specificSpot: cleanEvent.specificSpot,
      date: plantDate,
      startTime: '08:00 AM',
      endTime: '10:00 AM',
      latitude: cleanEvent.latitude,
      longitude: cleanEvent.longitude,
      methodInstructions:
        'Digging 2x2 ft pits, mixing organic vermicompost into cleaned soil bed, planting native shady saplings (Neem, Karanj, Gulmohar), watering, and securing bamboo protective tree guards.',
      suppliesRequired: [
        '15 Native Saplings (Neem / Karanj)',
        'Vermicompost bags',
        'Spades & digging shovels',
        'Bamboo tree guards',
        'Watering cans & hose',
      ],
      disposalPlan: 'Nursery plastic wrappers collected and sent for recycling; leftover soil graded into tree basins.',
      permissionNote: `Carried forward from cleanup drive (#${cleanEvent.id.slice(0, 8)}) with Municipal & local society consent.`,
      mentorId: cleanEvent.mentorId,
      mentorName: cleanEvent.mentorName,
      mentorPhone: cleanEvent.mentorPhone,
      eventLevel: 'area',
      capacity: 15,
      linkedEventId: cleanEvent.id, // Linking plant to clean event
      status: 'upcoming',
      wasteCollectedKg: 0,
      saplingsPlantedCount: 15,
      attendees: [],
    };

    setEvents((prev) => [plantEvent, ...prev]);
    return plantEvent;
  };

  // Admin Actions
  const addCity = (name: string, state: string, district?: string) => {
    const newCity: City = {
      id: `city-${name.toLowerCase().replace(/\s+/g, '-')}-${Date.now().toString().slice(-4)}`,
      name: name.trim(),
      state: state.trim(),
      district: district?.trim(),
      areas: [],
    };
    setCities((prev) => [...prev, newCity]);
    setSelectedCityId(newCity.id);
  };

  const addArea = (
    cityId: string,
    areaName: string,
    hotspots: string[],
    supplies: string[]
  ) => {
    const newArea: Area = {
      id: `area-${areaName.toLowerCase().replace(/\s+/g, '-')}-${Date.now().toString().slice(-4)}`,
      cityId,
      cityName: cities.find((c) => c.id === cityId)?.name || 'Unknown',
      name: areaName.trim(),
      garbageHotspots: hotspots.length > 0 ? hotspots : ['Main Market Naka', 'Public Garden Corner'],
      commonSuppliesNeeded: supplies.length > 0 ? supplies : ['Gloves', 'Garbage Bags', 'Brooms'],
    };

    setCities((prev) =>
      prev.map((c) =>
        c.id === cityId ? { ...c, areas: [...c.areas, newArea] } : c
      )
    );
  };

  const assignMentorToArea = (areaId: string, mentorUserId: string) => {
    const mentor = users.find((u) => u.id === mentorUserId);
    if (!mentor) return;

    setCities((prevCities) =>
      prevCities.map((city) => ({
        ...city,
        areas: city.areas.map((area) =>
          area.id === areaId
            ? {
                ...area,
                mentorId: mentor.id,
                mentorName: mentor.name,
                mentorPhone: mentor.phone,
              }
            : area
        ),
      }))
    );

    setUsers((prevUsers) =>
      prevUsers.map((u) =>
        u.id === mentorUserId
          ? { ...u, role: 'mentor' as const, assignedAreaId: areaId }
          : u
      )
    );
  };

  const registerNewMentor = (
    name: string,
    email: string,
    phone: string,
    areaId: string
  ) => {
    const newMentor: UserProfile = {
      id: `user-mentor-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      consentGiven: true,
      role: 'mentor',
      assignedAreaId: areaId,
      points: 100,
      level: 'Silver',
      completedDrivesCount: 2,
      treesPlantedCount: 10,
      treesAdoptedCount: 1,
      treesAliveCount: 1,
      hasCleanPlantProtectBadge: true,
      noShowCount: 0,
      registrationCount: 2,
      isFlaggedNoShow: false,
      avatarUrl: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}`,
    };

    setUsers((prev) => [...prev, newMentor]);
    assignMentorToArea(areaId, newMentor.id);
  };

  // User upcoming drives for in-app banner
  const userUpcomingDrives = events.filter(
    (e) =>
      e.status === 'upcoming' &&
      e.attendees.some((a) => a.userId === currentUser.id && a.status === 'registered')
  );

  const getUserCertificates = (userId: string) => {
    return certificates.filter((c) => c.volunteerId === userId);
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        users,
        cities,
        events,
        certificates,
        selectedCityId,
        setSelectedCityId,
        selectedAreaId,
        setSelectedAreaId,
        selectedFilterType,
        setSelectedFilterType,
        loginAsUser,
        quickSwitchRole,
        simulateGoogleSignIn,
        updateProfile,
        registerForEvent,
        cancelRegistration,
        createEvent,
        updateAttendance,
        addWalkInAttendee,
        submitEventProof,
        approveEvent,
        suggestLinkedPlantDrive,
        addCity,
        addArea,
        assignMentorToArea,
        registerNewMentor,
        currentCity,
        activeAreas,
        userUpcomingDrives,
        getUserCertificates,
        trees,
        adoptTree,
        addTreeUpdate,
        currentLanguage,
        setLanguage,
        t,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
