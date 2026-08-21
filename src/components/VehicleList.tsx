import type { IVehicleResult } from "../types";
interface IProps {
  vehicle: IVehicleResult[];
}
const VehicleList = ({ vehicle }: IProps) => {
  return (
    <ul className="columns-2 gap-4 lg:columns-3">
      {vehicle
        .filter((elem) => elem.Value)
        .map((elem) => (
          <li
            key={elem.VariableId}
            className="mb-4 break-inside-avoid rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200"
          >
            <p className="cursor-pointer text-xs font-medium uppercase tracking-wide text-slate-400">
              {elem.Variable}
            </p>

            <p className="mt-2 wrap-break-words font-medium text-slate-900">
              {elem.Value}
            </p>
          </li>
        ))}
    </ul>
  );
};

export default VehicleList;
