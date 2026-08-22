import type { IVehicleVariableInformationResult } from "./types";

const MAIN_URL = import.meta.env.VITE_MAIN_URL;

const fetchVehicleVatiable = async (
  id: string,
): Promise<IVehicleVariableInformationResult[]> => {
  const res = await fetch(
    `${MAIN_URL}/GetVehicleVariableValuesList/${id}?format=json`,
  );

  if (!res.ok) {
    throw new Error("Помилка NHTSA API");
  }
  const data = await res.json();
  return data?.Results;
};

export default fetchVehicleVatiable;
