import type { Asset } from "../types/asset";

export const assets: Asset[] = [
  {
    id: "SHJX2P",
    name: "SHJX2P",
    type: "AIRCRAFT",
    model: "TEST BENCH",
    homeAirport: "KTEB",
    serviceCategory: "BGA",
    manufacturer: "TEST BENCH",
    serialNumber: "999",
    status: "Active",
  },
  {
    id: "CNX900",
    name: "CNX900",
    type: "ROUTER",
    model: "CNX900",
    homeAirport: "KJFK",
    serviceCategory: "FalconConnect",
    manufacturer: "Honeywell",
    serialNumber: "12345",
    status: "Active",
  },
  {
    id: "MCS8000",
    name: "MCS 8000",
    type: "SATCOM TERMINAL",
    model: "MCS 8000",
    homeAirport: "EGLL",
    serviceCategory: "BGA",
    manufacturer: "Honeywell",
    serialNumber: "56789",
    status: "Inactive",
  },
];
