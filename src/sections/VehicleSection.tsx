import Loader from "../components/Loader";
import VehicleList from "../components/VehicleList";
import type { IHistory, IVehicleResult } from "../types";

interface IProps {
  isLoading: boolean;
  history: IHistory[];
  vehicle: IVehicleResult[];
}
const VehicleSection = ({ isLoading, history, vehicle }: IProps) => {
  return (
    <section className="px-4 pt-10 pb-16">
      <div className="container--custom">
        {((history.length > 0 && vehicle.length) ||
          (history.length === 0 && isLoading)) && (
          <div className="mb-6">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              інформація стосовно авто
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Дані, отриманні по VIN
            </p>
          </div>
        )}
        {isLoading && <Loader />}
        {!isLoading && vehicle && vehicle.length > 0 && (
          <VehicleList vehicle={vehicle} />
        )}
      </div>
    </section>
  );
};

export default VehicleSection;
