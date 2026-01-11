import { useState } from "react";
import "./ServicesMatrix.scss";

type ServiceFlags = {
  jx: boolean;
  gx: boolean;
  g2x: boolean;
  sbb: boolean;
  swift64: boolean;
  iridium: boolean;
};

type LocationRow = {
  id: string;
  name: string;
  aircraft: string;
  services: ServiceFlags;
};

const locations: LocationRow[] = [
  {
    id: "N221NT",
    name: "N221NT",
    aircraft: "Beechcraft Denali",
    services: {
      jx: false,
      gx: false,
      g2x: false,
      sbb: false,
      swift64: false,
      iridium: true,
    },
  },
  {
    id: "N253PK",
    name: "N253PK",
    aircraft: "Cessna 680A",
    services: {
      jx: false,
      gx: false,
      g2x: false,
      sbb: false,
      swift64: false,
      iridium: true,
    },
  },
  {
    id: "N4TR",
    name: "N4TR",
    aircraft: "Cessna 700",
    services: {
      jx: false,
      gx: false,
      g2x: false,
      sbb: false,
      swift64: false,
      iridium: true,
    },
  },
];

export default function ServicesMatrix() {
  const [selected, setSelected] = useState<string>("ALL");

  const filtered =
    selected === "ALL"
      ? locations
      : locations.filter((l) => l.id === selected);

  return (
    <div className="matrix-container">
      {/* LEFT PANEL */}
      <div className="locations-panel">
        <div
          className={`location-item ${selected === "ALL" ? "active" : ""}`}
          onClick={() => setSelected("ALL")}
        >
          All
        </div>

        {locations.map((loc) => (
          <div
            key={loc.id}
            className={`location-item ${
              selected === loc.id ? "active" : ""
            }`}
            onClick={() => setSelected(loc.id)}
          >
            <span className="dot" />
            <div>
              <div className="loc-name">{loc.name}</div>
              <div className="loc-sub">{loc.aircraft}</div>
            </div>
          </div>
        ))}
      </div>

      {/* RIGHT TABLE */}
      <div className="table-panel">
        <table>
          <thead>
            <tr>
              <th>Location</th>
              <th>JX</th>
              <th>GX</th>
              <th>G2X</th>
              <th>SBB</th>
              <th>Swift64</th>
              <th>Iridium</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((row) => (
              <tr key={row.id}>
                <td className="location-link">{row.name}</td>
                {Object.values(row.services).map((val, i) => (
                  <td key={i}>
                    {val && <span className="check">✔</span>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
