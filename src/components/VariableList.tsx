import type { IVehicleVariableInformationResult } from "../types";
interface IProps {
  data: IVehicleVariableInformationResult[];
}
const VariableList = ({ data }: IProps) => {
  return (
    <ul className="columns-2 lg:columns-3 mt-12">
      {data.map((elem) => (
        <li
          key={elem.Id}
          className="mb-4 break-inside-avoid rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200"
        >
          <p className=" wrap-break-words font-medium text-slate-900">
            {elem.Name}
          </p>
        </li>
      ))}
    </ul>
  );
};

export default VariableList;
