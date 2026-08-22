import { Link } from "react-router-dom";
interface IProps {
  error?: unknown;
}
const ErrorSection = ({ error }: IProps) => {
  const message =
    typeof error === "string" ? error : "Здається сталась помилка";

  return (
    <section>
      <div className="container--custom text-center">
        <p className="mb-8 text-2xl font-bold text-slate-900">{message}</p>
        <Link
          to={"/"}
          className="rounded-2xl bg-slate-900 px-5 py-3 font-medium text-white transition hover:bg-slate-800"
        >
          {`На Головнy ->`}
        </Link>
      </div>
    </section>
  );
};

export default ErrorSection;
