import { Link } from "react-router-dom";
import type { IVehicleVariableResult } from "../types";

interface IProps {
  variables: IVehicleVariableResult[];
}
const VariablesList = ({ variables }: IProps) => {
  return (
    <ul className="gap-4 md:columns-2  lg:columns-3">
      {variables.map((elem) => (
        <li
          key={elem.ID}
          className="mb-4 break-inside-avoid rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200"
        >
          <p className="cursor-pointer text-xs font-medium uppercase tracking-wide text-slate-400">
            {elem.GroupName}
          </p>
          <h4 className="mt-1 text-lg font-semibold leading-snug text-slate-800">
            {elem.Name}
          </h4>
          <div
            className="mt-2 wrap-break-words font-medium text-slate-900"
            //* Так можно вставить html разметку или обычный текст
            //* Но текст вставляется без тега :((
            dangerouslySetInnerHTML={{
              __html: elem.Description,
            }}
          ></div>
          <Link
            to={`/variables/${elem.ID}`}
            className="block rounded-xl px-4 py-2 mt-4 justify-self-end text-sm font-medium text-indigo-600 transition hover:bg-indigo-100"
          >{`Детальніше ->`}</Link>
        </li>
      ))}
    </ul>
  );
};

export default VariablesList;
