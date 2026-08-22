import type { SubmitEvent } from "react";

const VIN_LENGTH = Number(import.meta.env.VITE_VIN_LENGTH);

interface IProps {
  handleSubmit: (e: SubmitEvent<HTMLFormElement>) => Promise<void>;
  handleChange: () => void;
  isLoading: boolean;
  error: string | null;
}
const FinderSection = ({
  handleSubmit,
  handleChange,
  isLoading,
  error,
}: IProps) => {
  return (
    <section className="px-4">
      <div className="container-custom rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <div className="mb-8">
          <p className="mb-2 text-sm font-medium uppercase tracking-wider text-indigo-600">
            Vin decoder
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Перевірка VIN
          </h1>

          <p className="mt-2 text-slate-500">
            Введіть 17-значний VIN, щоб отримати інформацію стосовно авто.
          </p>
        </div>

        <form className="grid gap-4" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="vin"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              VIN номер
            </label>

            <input
              id="vin"
              name="vin"
              placeholder="Наприклад: JN1AZ4EH7DM430111"
              type="text"
              maxLength={VIN_LENGTH}
              autoComplete="off"
              className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 font-mono uppercase text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
              onChange={handleChange}
            />
          </div>

          {error && <div className=" text-sm text-red-600 ">{error}</div>}

          <button
            disabled={isLoading}
            type="submit"
            className="rounded-2xl bg-slate-900 px-5 py-3 font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isLoading ? "Завантаження..." : "Шукати ->"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default FinderSection;
