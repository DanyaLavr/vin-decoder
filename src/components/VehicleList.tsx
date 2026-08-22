import { Link } from "react-router-dom";
import type { IVehicleResult } from "../types";
interface IProps {
  vehicle: IVehicleResult[];
}
const VehicleList = ({ vehicle }: IProps) => {
  return (
    <ul className="columns-2 lg:columns-3">
      {vehicle
        .filter((elem) => elem.Value)
        .map((elem) => (
          <li
            key={elem.VariableId}
            className="mb-4 grid rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200"
          >
            <Link
              to={`/variables/${elem.VariableId}`}
              className="cursor-pointer text-xs font-medium uppercase tracking-wide text-slate-400"
            >
              {elem.Variable}
            </Link>
            //! wrap-break-words - не работает, Tailwind врет
            <p className="mt-2 break-words font-medium text-slate-900">
              {elem.Value}
            </p>
            <Link
              to={`/variables/${elem.VariableId}`}
              className="btn--accent mt-4 md:hidden"
            >{`Варіанти ->`}</Link>
          </li>
        ))}
    </ul>
  );
};

export default VehicleList;
