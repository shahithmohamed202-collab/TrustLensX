const TRAVEL_DATA_KEY = "lifeMapTravelData";
const DEFAULT_USER_KEY = "Guest";

export const defaultTravelData = {
  totalKm: 0,
  totalTrips: 0,
  totalDays: 0,
  xp: 0,
  travelScore: 0,

  citiesVisited: [],
  statesVisited: [],
  countriesVisited: [],
  tripHistory: [],
  journalEntries: [],
  rideBookings: [],
  badges: [],
  bucketList: [],

  fuelSaved: 0,
  moneySaved: 0,
};

const isLegacyTravelShape = (value) =>
  value && typeof value === "object" && !Array.isArray(value) &&
  ("totalKm" in value || "tripHistory" in value || "citiesVisited" in value);

const createEmptyUserRecord = () => ({ ...defaultTravelData });

const saveTravelStore = (store) => {
  localStorage.setItem(TRAVEL_DATA_KEY, JSON.stringify(store));
};

const getStoredTravelState = () => {
  try {
    const raw = localStorage.getItem(TRAVEL_DATA_KEY);
    if (!raw) {
      const initial = {
        activeUser: DEFAULT_USER_KEY,
        currentAccountEmail: null,
        accounts: {},
        users: { [DEFAULT_USER_KEY]: createEmptyUserRecord() },
      };
      saveTravelStore(initial);
      return initial;
    }

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") throw new Error("Invalid store");

    if (parsed.users && typeof parsed.users === "object") {
      const users = { ...parsed.users };
      const activeUser = parsed.activeUser && users[parsed.activeUser] ? parsed.activeUser : Object.keys(users)[0] || DEFAULT_USER_KEY;
      if (!users[activeUser]) {
        users[activeUser] = createEmptyUserRecord();
      }
      const store = {
        ...parsed,
        users,
        activeUser,
        currentAccountEmail: parsed.currentAccountEmail || null,
        accounts: typeof parsed.accounts === "object" && parsed.accounts ? parsed.accounts : {},
      };
      saveTravelStore(store);
      return store;
    }

    if (isLegacyTravelShape(parsed)) {
      const legacyStore = {
        activeUser: DEFAULT_USER_KEY,
        currentAccountEmail: null,
        accounts: {},
        users: { [DEFAULT_USER_KEY]: { ...defaultTravelData, ...parsed } },
      };
      saveTravelStore(legacyStore);
      return legacyStore;
    }

    const initial = {
      activeUser: DEFAULT_USER_KEY,
      currentAccountEmail: null,
      accounts: {},
      users: { [DEFAULT_USER_KEY]: createEmptyUserRecord() },
    };
    saveTravelStore(initial);
    return initial;
  } catch {
    const initial = {
      activeUser: DEFAULT_USER_KEY,
      currentAccountEmail: null,
      accounts: {},
      users: { [DEFAULT_USER_KEY]: createEmptyUserRecord() },
    };
    saveTravelStore(initial);
    return initial;
  }
};

export const getActiveUserId = () => getStoredTravelState().activeUser;

export const getUserList = () => Object.keys(getStoredTravelState().users);

export const createUser = (userName) => {
  const store = getStoredTravelState();
  const normalizedUserName = userName.trim() || `${DEFAULT_USER_KEY}-${Date.now()}`;
  if (!store.users[normalizedUserName]) {
    store.users[normalizedUserName] = createEmptyUserRecord();
  }
  store.activeUser = normalizedUserName;
  saveTravelStore(store);
  return normalizedUserName;
};

export const setActiveUserId = (userName) => {
  const store = getStoredTravelState();
  const normalizedUserName = userName.trim() || DEFAULT_USER_KEY;
  if (!store.users[normalizedUserName]) {
    store.users[normalizedUserName] = createEmptyUserRecord();
  }
  store.activeUser = normalizedUserName;
  saveTravelStore(store);
  return normalizedUserName;
};

export const deleteUser = (userName) => {
  const store = getStoredTravelState();
  const normalizedUserName = userName.trim() || DEFAULT_USER_KEY;
  if (!store.users[normalizedUserName]) {
    return store.activeUser;
  }
  const userKeys = Object.keys(store.users);
  if (userKeys.length <= 1) {
    return store.activeUser;
  }
  delete store.users[normalizedUserName];
  const nextActive = store.activeUser === normalizedUserName ? Object.keys(store.users)[0] : store.activeUser;
  store.activeUser = nextActive;
  saveTravelStore(store);
  return nextActive;
};

const stateMap = {
  chennai: "Tamil Nadu",
  coimbatore: "Tamil Nadu",
  ooty: "Tamil Nadu",
  madurai: "Tamil Nadu",
  trichy: "Tamil Nadu",
  salem: "Tamil Nadu",
  erode: "Tamil Nadu",
  munnar: "Kerala",
  kochi: "Kerala",
  alleppey: "Kerala",
  wayanad: "Kerala",
  varkala: "Kerala",
  bangalore: "Karnataka",
  mysore: "Karnataka",
  coorg: "Karnataka",
  goa: "Goa",
  hyderabad: "Telangana",
  mumbai: "Maharashtra",
  pune: "Maharashtra",
  nashik: "Maharashtra",
  delhi: "Delhi",
  jaipur: "Rajasthan",
  udaipur: "Rajasthan",
  jaisalmer: "Rajasthan",
  jodhpur: "Rajasthan",
  amritsar: "Punjab",
  shimla: "Himachal Pradesh",
  manali: "Himachal Pradesh",
  srinagar: "Jammu & Kashmir",
  leh: "Ladakh",
  rishikesh: "Uttarakhand",
  haridwar: "Uttarakhand",
  gangtok: "Sikkim",
  darjeeling: "West Bengal",
  guwahati: "Assam",
  bhubaneswar: "Odisha",
  puri: "Odisha",
  pondicherry: "Puducherry",
  kodaikanal: "Tamil Nadu",
  kanyakumari: "Tamil Nadu",
};

export const rankLevels = [
  { minXP: 10000, label: "Legend 👑", next: null },
  { minXP: 5000, label: "Nomad 🌍", next: "Legend 👑" },
  { minXP: 1000, label: "Adventurer 🏆", next: "Nomad 🌍" },
  { minXP: 500, label: "Rider 🏍", next: "Adventurer 🏆" },
  { minXP: 0, label: "Explorer 🚀", next: "Rider 🏍" },
];

export const badgeDefinitions = [
  {
    key: "firstRide",
    label: "First Ride",
    description: "Log your first completed trip.",
    condition: (data) => data.totalTrips >= 1,
  },
  {
    key: "hundredKmExplorer",
    label: "100 KM Explorer",
    description: "Travel at least 100 KM total.",
    condition: (data) => data.totalKm >= 100,
  },
  {
    key: "thousandKmClub",
    label: "1000 KM Club",
    description: "Travel 1000 KM in total.",
    condition: (data) => data.totalKm >= 1000,
  },
  {
    key: "weekendTraveler",
    label: "Weekend Traveler",
    description: "Complete at least 3 trips.",
    condition: (data) => data.totalTrips >= 3,
  },
  {
    key: "cityHunter",
    label: "City Hunter",
    description: "Visit 5 unique cities.",
    condition: (data) => (data.citiesVisited?.length || 0) >= 5,
  },
  {
    key: "stateExplorer",
    label: "State Explorer",
    description: "Visit 3 unique states.",
    condition: (data) => (data.statesVisited?.length || 0) >= 3,
  },
  {
    key: "travelAddict",
    label: "Travel Addict",
    description: "Complete 10 trips.",
    condition: (data) => data.totalTrips >= 10,
  },
  {
    key: "adventureMaster",
    label: "Adventure Master",
    description: "Finish at least one long-distance ride.",
    condition: (data) =>
      (data.tripHistory || []).some((trip) => trip.distance >= 400),
  },
  {
    key: "nightRider",
    label: "Night Rider",
    description: "Complete a trip longer than 300 KM.",
    condition: (data) =>
      (data.tripHistory || []).some((trip) => trip.distance >= 300),
  },
  {
    key: "lifeMapLegend",
    label: "LifeMap Legend",
    description: "Reach 10000 XP.",
    condition: (data) => data.xp >= 10000,
  },
];

const buildBadges = (data) =>
  badgeDefinitions.map((badge) => ({
    ...badge,
    unlocked: badge.condition(data),
  }));

export const getTravelData = () => {
  const store = getStoredTravelState();
  const activeData = store.users[store.activeUser] || createEmptyUserRecord();
  const mergedData = {
    ...defaultTravelData,
    ...activeData,
    badges: buildBadges({ ...defaultTravelData, ...activeData }),
  };
  return mergedData;
};

export const saveTravelData = (data) => {
  const store = getStoredTravelState();
  const activeUser = store.activeUser || DEFAULT_USER_KEY;
  const safeData = {
    ...defaultTravelData,
    ...data,
    badges: buildBadges({ ...defaultTravelData, ...data }),
    bucketList: (data.bucketList || []),
  };
  store.users[activeUser] = safeData;
  saveTravelStore(store);
  return safeData;
};

export const getRankData = (xp = 0) => {
  const currentRank = rankLevels.find((rank) => xp >= rank.minXP) || rankLevels[rankLevels.length - 1];
  const currentIndex = rankLevels.indexOf(currentRank);
  const nextRank = rankLevels[currentIndex - 1] || null;
  const nextXP = nextRank ? nextRank.minXP : currentRank.minXP;
  const progress = nextRank
    ? Math.min(100, Math.round(((xp - currentRank.minXP) / (nextXP - currentRank.minXP)) * 100))
    : 100;

  return {
    label: currentRank.label,
    currentXP: xp,
    nextLabel: nextRank ? nextRank.label : "MAX",
    nextXP,
    progress,
    xpToNext: Math.max(0, nextXP - xp),
  };
};

export const calculateTravelScore = (data) => {
  const xpScore = Math.min(50, Math.round((data.xp || 0) / 200));
  const distanceScore = Math.min(30, Math.round((data.totalKm || 0) / 100));
  const badgeScore = Math.min(20, (data.badges || []).filter((badge) => badge.unlocked).length * 2);
  return Math.min(100, xpScore + distanceScore + badgeScore);
};

export const addTrip = ({ destination, distance, date }) => {
  const data = getTravelData();
  const normalized = (destination || "").trim();
  const city = normalized
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
  const state = stateMap[normalized.toLowerCase()] || null;
  const tripDistance = Number(distance) || 0;
  const xpEarned = Math.floor(tripDistance / 10);
  const durationDays = Math.max(1, Math.round(tripDistance / 120));
  const tripDate = date || new Date().toISOString();

  const newTrip = {
    id: Date.now(),
    destination: city || "Unknown",
    distance: tripDistance,
    xp: xpEarned,
    date: tripDate,
    durationDays,
  };

  const citiesVisited = Array.from(
    new Set([...(data.citiesVisited || []), city || "Unknown"]).values()
  );

  const statesVisited = state
    ? Array.from(new Set([...(data.statesVisited || []), state]).values())
    : data.statesVisited || [];

  const countriesVisited = Array.from(new Set([...(data.countriesVisited || []), "India"]).values());

  const updatedData = {
    ...data,
    totalKm: (data.totalKm || 0) + tripDistance,
    totalTrips: (data.totalTrips || 0) + 1,
    xp: (data.xp || 0) + xpEarned,
    totalDays: (data.totalDays || 0) + durationDays,
    tripHistory: [newTrip, ...(data.tripHistory || [])],
    citiesVisited,
    statesVisited,
    countriesVisited,
    fuelSaved: Math.round((data.fuelSaved || 0) + tripDistance / 15),
    moneySaved: Math.round((data.moneySaved || 0) + tripDistance * 1.2),
  };

  updatedData.travelScore = calculateTravelScore(updatedData);

  return saveTravelData(updatedData);
};

export const saveJournalEntry = (entry) => {
  const data = getTravelData();
  const journalEntries = data.journalEntries || [];
  const updatedEntry = {
    id: entry.id || Date.now(),
    destination: entry.destination || "Unknown",
    date: entry.date || new Date().toISOString(),
    notes: entry.notes || "",
    mood: entry.mood || "Neutral",
  };

  const updatedJournal = journalEntries.some((item) => item.id === updatedEntry.id)
    ? journalEntries.map((item) => (item.id === updatedEntry.id ? updatedEntry : item))
    : [updatedEntry, ...journalEntries];

  const updatedData = {
    ...data,
    journalEntries: updatedJournal,
  };

  return saveTravelData(updatedData);
};

export const deleteJournalEntry = (entryId) => {
  const data = getTravelData();
  const journalEntries = (data.journalEntries || []).filter((item) => item.id !== entryId);
  const updatedData = {
    ...data,
    journalEntries,
  };
  return saveTravelData(updatedData);
};

// Bucket list helpers
export const getBucketList = () => {
  const data = getTravelData();
  return data.bucketList || [];
};

export const addToBucketList = (item) => {
  const data = getTravelData();
  const list = Array.isArray(data.bucketList) ? data.bucketList.slice() : [];
  const key = (item && (item.key || item.title || item.id)) || Date.now();
  if (!list.some((i) => (i.key || i.title || i.id) === key)) {
    list.unshift({ key, ...item });
  }
  const updated = {
    ...data,
    bucketList: list,
  };
  return saveTravelData(updated);
};

export const removeFromBucketList = (key) => {
  const data = getTravelData();
  const list = (data.bucketList || []).filter((i) => (i.key || i.title || i.id) !== key);
  const updated = {
    ...data,
    bucketList: list,
  };
  return saveTravelData(updated);
};
