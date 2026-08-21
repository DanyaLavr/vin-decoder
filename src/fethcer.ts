import fetchVehicleVarieblesList from "./fetchVehicleVarieblesList";
import fetchVehicleWithVin from "./fetchVehicleWithVin";
import type { IVehicleResult, IVehicleVariableResult } from "./types";

type TVehicleParams = {
  mode: "vehicle";
  vin: string;
};

type TVariablesParams = {
  mode: "variables";
};
function fethcer(props: TVehicleParams): Promise<IVehicleResult[]>;
function fethcer(props: TVariablesParams): Promise<IVehicleVariableResult[]>;

async function fethcer(props: TVehicleParams | TVariablesParams) {
  const { mode } = props;
  switch (mode) {
    case "vehicle":
      return fetchVehicleWithVin(props.vin);
    case "variables":
      return fetchVehicleVarieblesList();
  }
}

export default fethcer;
