import { useEffect, useState } from "react";
import type { IHistory } from "../types";

interface IProps {
  history: IHistory[];

  handleHistoryClick: (item: IHistory) => void;
}
const HistorySection = ({ history, handleHistoryClick }: IProps) => {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => {
      window.addEventListener("resize", handleResize);
    };
  }, []);
  return (
    <section className="px-4 py-10">
      {history && history.length > 0 ? (
        <div className="container--custom rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-900">
              Історія перевірок
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Список VIN-номерів, які перевіряли раніше
            </p>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {history.map((item) => (
              <div
                onClick={
                  width >= 768 ? () => handleHistoryClick(item) : () => {}
                }
                key={item.id}
                className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 transition hover:border-indigo-300 hover:bg-indigo-50 md:justify-center md:cursor-pointer"
              >
                <p className="font-mono font-semibold tracking-wider text-slate-900 ">
                  {item.vin}
                </p>

                <button
                  onClick={() => handleHistoryClick(item)}
                  className="md:hidden rounded-xl px-4 py-2 text-sm font-medium text-indigo-600 transition hover:bg-indigo-100"
                >
                  {`Ще раз ->`}
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="container--custom rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
          <p className="text-lg font-medium text-slate-700">
            История пока пуста
          </p>

          <p className="mt-2 text-sm text-slate-400">
            На цьому місті будуть відображатись ваші попередні перевірки VIN
          </p>
        </div>
      )}
    </section>
  );
};

export default HistorySection;
