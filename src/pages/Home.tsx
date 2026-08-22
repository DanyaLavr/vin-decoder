import { v4 as uuid } from "uuid";
import { useEffect, useState, type SubmitEvent } from "react";
import FinderSection from "../sections/FinderSection";
import HistorySection from "../sections/HistorySection";
import type { IHistory, IVehicleResult } from "../types";
import VehicleSection from "../sections/VehicleSection";
import fethcer from "../fethcer";

const Home = () => {
  const [vehicle, setVehicle] = useState<IVehicleResult[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [history, setHistory] = useState<IHistory[]>([]);
  const [error, setError] = useState<string | null>(null);

  const updateHistory = (vin: string) => {
    setHistory((prev) => {
      const filtered = prev.filter((item) => item.vin !== vin);

      return [{ vin, id: uuid() }, ...filtered].slice(0, 3);
    });
  };
  const handleVihecleFetch = async (vin: string) => {
    if (isLoading) {
      return null;
    }
    setIsLoading(true);
    setError(null);
    try {
      const vehicle = await fethcer({ mode: "vehicle", vin });
      if (!vehicle) {
        throw new Error("Авто не було знайдено");
      }
      setVehicle(vehicle);
      updateHistory(vin);
      return vehicle;
    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError("Не вдалося отримати дані");
      }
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
  useEffect(() => {
    if (history.length)
      localStorage.setItem("history", JSON.stringify(history));
  }, [history]);
  useEffect(() => {
    const data = localStorage.getItem("history");
    if (!data) {
      return;
    }
    try {
      const history = JSON.parse(data);
      if (history && history.length) {
        setHistory(history);
      }
    } catch {
      localStorage.removeItem("history");
    }
  }, [setHistory]);
  return (
    <>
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
    </>
  );
};

export default Home;
