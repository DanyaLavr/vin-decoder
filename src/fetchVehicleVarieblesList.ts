import type { IVehicleVariableResult } from "./types";

const MAIN_URL = "https://vpic.nhtsa.dot.gov/api/vehicles";

const fetchVehicleVarieblesList = async (): Promise<
  IVehicleVariableResult[]
> => {
  const res = await fetch(`${MAIN_URL}/getvehiclevariablelist?format=json`);

  if (!res.ok) {
    throw new Error("Помилка NHTSA API");
  }
  const data = await res.json();
  return data?.Results;
};

export default fetchVehicleVarieblesList;
