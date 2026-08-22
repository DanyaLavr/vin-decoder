import { Link } from "react-router-dom";
import type { IVehicleResult } from "../types";
interface IProps {
  vehicle: IVehicleResult[];
}
const VehicleList = ({ vehicle }: IProps) => {
  return (
    <ul className=" md:columns-2 lg:columns-3">
      {vehicle
        .filter((elem) => elem.Value)
        .map((elem) => (
          <li
            key={elem.VariableId}
            className="mb-4 break-inside-avoid inline-block w-full rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200"
          >
            <Link
              to={`/variables/${elem.VariableId}`}
              className="cursor-pointer text-xs font-medium uppercase tracking-wide text-slate-400"
            >
              {elem.Variable}
            </Link>

            <p className="mt-2 break-words font-medium text-slate-900">
              {elem.Value}
            </p>
            <Link
              to={`/variables/${elem.VariableId}`}
              className="btn--accent mt-1 md:mt-4 ml-auto block lg:hidden"
            >{`Варіанти ->`}</Link>
          </li>
        ))}
    </ul>
  );
};

export default VehicleList;
