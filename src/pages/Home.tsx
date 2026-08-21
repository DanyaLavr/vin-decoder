import { v4 as uuid } from "uuid";
import { useState, type SubmitEvent } from "react";
import FinderSection from "../sections/FinderSection";
import HistorySection from "../sections/HistorySection";
import type { IHistory, IVehicleResult } from "../types";
import VehicleSection from "../sections/VehicleSection";

const VIN_LENGTH = 17;

const Home = () => {
  const [vehicle, setVehicle] = useState<IVehicleResult[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [history, setHistory] = useState<IHistory[]>([]);
  const [error, setError] = useState<string | null>(null);
  const updateHistory = (vin: string) => {
    setHistory((prev) => [{ vin, id: uuid() }, ...prev.slice(0, 2)]);
  };
  const fetchVehicleWithVin = async (
    vin: string,
  ): Promise<IVehicleResult[] | null> => {
    if (vin.length > VIN_LENGTH) {
      setError(`VIN занадто довгий, має містити ${VIN_LENGTH} символів`);
      return null;
    }
    if (vin.length < VIN_LENGTH) {
      setError(`VIN занадто короткий, має містити ${VIN_LENGTH} символів`);
      return null;
    }

    try {
      const res = await fetch(
        `https://vpic.nhtsa.dot.gov/api/vehicles/decodevin/${vin}?format=json`,
      );

      if (!res.ok) {
        throw new Error("Помилка NHTSA API");
      }
      const data = await res.json();
      const results = data.Results;
      return results.filter(
        (elem: IVehicleResult) =>
          elem?.Variable !== "Error Code" && elem?.Variable !== "Error Text",
      );
    } catch (e) {
      setError("Не вдалося отримати дані");

      //! Нужен класс под ошибку и закинуть в стейт
      console.error(e);
      return null;
    } finally {
    }
  };

  const handleVihecleFetch = async (vin: string) => {
    if (isLoading) {
      return null;
    }
    setIsLoading(true);
    setError(null);
    try {
      const vehicle = await fetchVehicleWithVin(vin);
      if (!vehicle) {
        throw new Error("Авто не було знайдено");
      }
      setVehicle(vehicle);
      updateHistory(vin);
      return vehicle;
    } catch (e) {
      setError("Не вдалося отримати дані");

      //! Нужен класс под ошибку и закинуть в стейт
      console.error(e);
      return null;
    } finally {
      setIsLoading(false);
    }
  };
  //* Finder
  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const vin = formData.get("vin");

    if (typeof vin !== "string") {
      setError("Здається сталась помилка, спробуйте ще раз");
      return;
    }
    const res = await handleVihecleFetch(vin);

    if (res) {
      form.reset();
    }
  };
  const handleChange = () => {
    setError(null);
  };

  //* History
  const handleHistoryClick = async (historyElement: IHistory) => {
    const { vin, id } = historyElement;
    await handleVihecleFetch(vin);
    setHistory((prev) => prev.filter((elem) => elem.id !== id));
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <FinderSection
        handleSubmit={handleSubmit}
        handleChange={handleChange}
        isLoading={isLoading}
        error={error}
      />
      <HistorySection
        history={history}
        handleHistoryClick={handleHistoryClick}
      />
      <VehicleSection
        isLoading={isLoading}
        vehicle={vehicle}
        history={history}
      />
    </main>
  );
};

export default Home;
