export interface IVehicleResult {
  Value: string | null;
  ValueId: string | null;
  Variable: string;
  VariableId: number;
}
export interface IHistory {
  vin: string;
  id: string;
}
type TVehicleVariableDataType = "string" | "int" | "decimal" | "lookup";

type TVehicleVariableGroupName = string | null;

export interface IVehicleVariableResult {
  DataType: TVehicleVariableDataType;
  Description: string;
  GroupName: TVehicleVariableGroupName;
  ID: number;
  Name: string;
}
export interface IVehicleVariableInformationResult {
  ElementName: string;
  Id: string;
  Name: string;
}
