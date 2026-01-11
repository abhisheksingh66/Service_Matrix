export type Asset = {
  id: string;
  name: string;
  type: string;
  model: string;
  homeAirport: string;
  serviceCategory: string;
  manufacturer: string;
  serialNumber: string;
  status: "Active" | "Inactive";
};
