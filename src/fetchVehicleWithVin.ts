import type { IVehicleResult } from "./types";

const VIN_LENGTH = Number(import.meta.env.VITE_VIN_LENGTH);
const MAIN_URL = import.meta.env.VITE_MAIN_URL;

const fetchVehicleWithVin = async (vin: string) => {
  if (vin.length > VIN_LENGTH) {
    throw new Error(`VIN занадто довгий, має містити ${VIN_LENGTH} символів`);
  }
  if (vin.length < VIN_LENGTH) {
    throw new Error(`VIN занадто короткий, має містити ${VIN_LENGTH} символів`);
  }

  const res = await fetch(`${MAIN_URL}/decodevin/${vin}?format=json`);

  if (!res.ok) {
    throw new Error("Помилка NHTSA API");
  }
  const data: { Results: IVehicleResult[] } = await res.json();
  return data.Results.filter(
    (elem) => elem.Variable !== "Error Code" && elem.Variable !== "Error Text",
  );
};

export default fetchVehicleWithVin;
