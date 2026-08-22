import fetchVehicleVarieblesList from "./fetchVehicleVarieblesList";
import fetchVehicleVatiable from "./fetchVehicleVatiable";
import fetchVehicleWithVin from "./fetchVehicleWithVin";
import type {
  IVehicleResult,
  IVehicleVariableInformationResult,
  IVehicleVariableResult,
} from "./types";

type TVehicleParams = {
  mode: "vehicle";
  vin: string;
};

type TVariablesParams = {
  mode: "variables";
};
type TVariableWithIdParams = {
  mode: "variableWithId";
  id: string;
};
function fethcer(props: TVehicleParams): Promise<IVehicleResult[]>;
function fethcer(props: TVariablesParams): Promise<IVehicleVariableResult[]>;

function fethcer(
  props: TVariableWithIdParams,
): Promise<IVehicleVariableInformationResult[]>;

async function fethcer(
  props: TVehicleParams | TVariablesParams | TVariableWithIdParams,
) {
  const { mode } = props;
  switch (mode) {
    case "vehicle":
      return fetchVehicleWithVin(props.vin);
    case "variables":
      return fetchVehicleVarieblesList();
    case "variableWithId":
      return fetchVehicleVatiable(props.id);
  }
}

export default fethcer;
