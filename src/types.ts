export type Matrix = {
  columns: string[];
  index: string[];
  values: (number | null)[][];
};

export type Summary = {
  totalListings: number;
  newBuilds: number;
  secondary: number;
  districts: string[];
  districtCount: number;
  medianPrice: number;
  meanPrice: number;
  medianPricePerM2: number;
  meanPricePerM2: number;
  medianArea: number;
  meanArea: number;
  minPrice: number;
  maxPrice: number;
  minPricePerM2: number;
  maxPricePerM2: number;
  describe: Matrix;
};

export type DistrictRow = {
  district: string;
  avgPricePerM2: number;
  medianPricePerM2: number;
  listings: number;
};

export type RoomRow = {
  rooms: number;
  avgPricePerM2: number;
  listings: number;
};

export type RoomsAnswer = {
  pearson: number;
  spearman: number;
  byRoomCount: RoomRow[];
};

export type FloorRow = {
  floorLevel: string;
  avgPrice: number;
  medianPrice: number;
  listings: number;
};

export type BuildingTypeRow = {
  buildingType: string;
  Price_KZT_mean: number;
  Price_KZT_median: number;
  Price_KZT_count: number;
  Price_per_m2_mean: number;
  Price_per_m2_median: number;
  Price_per_m2_count: number;
};

export type MicrodistrictRow = {
  microdistrict: string;
  avgPricePerM2: number;
  listings: number;
};

export type BuildYearRow = {
  buildYear: number;
  medianPricePerM2: number;
  avgPricePerM2: number;
  listings: number;
};

export type Listing = {
  Listing_ID: number;
  Title: string;
  Price_KZT: number;
  Price_per_m2: number | null;
  Area_m2: number | null;
  Rooms: number | null;
  District: string | null;
  Address: string | null;
  Build_Year: number | null;
  Current_Floor: number | null;
  Total_Floors: number | null;
  Residential_Complex: string | null;
  House_Type: string | null;
  Ceiling_Height: number | null;
  Bathroom: string | null;
  Is_NewBuild: boolean;
  Market_Segment: string | null;
  Listing_URL: string | null;
};

export type Questions = Record<string, string>;
