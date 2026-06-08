export const defaultTravelData = {

  totalKm: 0,

  totalTrips: 0,

  totalDays: 0,

  xp: 0,

  citiesVisited: [],

  countriesVisited: [],

  tripHistory: []
};

export const getTravelData = () => {

  const data =
    localStorage.getItem(
      "travelData"
    );

  return data
    ? JSON.parse(data)
    : defaultTravelData;
};

export const saveTravelData = (
  data
) => {

  localStorage.setItem(
    "travelData",
    JSON.stringify(data)
  );
};