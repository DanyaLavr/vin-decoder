import type { IHistory, IVehicleResult } from "../types";

interface IProps {
  isLoading: boolean;
  history: IHistory[];
  vehicle: IVehicleResult[];
}
const VehicleSection = ({ isLoading, history, vehicle }: IProps) => {
  return (
    <section className="px-4 pb-16">
      <div className="container--custom">
        {(history.length > 0 || (history.length === 0 && isLoading)) && (
          <div className="mb-6">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              інформація стосовно авто
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Дані, отриманні по VIN
            </p>
          </div>
        )}
        {isLoading && <p>LOADING...</p>}
        {!isLoading && vehicle && vehicle.length > 0 && (
          <>
            <div className="columns-2 gap-4 lg:columns-3">
              {vehicle
                .filter((elem) => elem.Value)
                .map((elem) => (
                  <div
                    key={elem.VariableId}
                    className="mb-4 break-inside-avoid rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200"
                  >
                    <p className="cursor-pointer text-xs font-medium uppercase tracking-wide text-slate-400">
                      {elem.Variable}
                    </p>

                    <p className="mt-2 wrap-break-words font-medium text-slate-900">
                      {elem.Value}
                    </p>
                  </div>
                ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default VehicleSection;
