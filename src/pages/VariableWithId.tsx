import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import fethcer from "../fethcer";
import VariableList from "../components/VariableList";

import Loader from "../components/Loader";
import ErrorSection from "../components/ErrorSection";

const VariableWithId = () => {
  const { variableId } = useParams();
  if (!variableId) {
    return <ErrorSection />;
  }
  const { data, error, isLoading } = useQuery({
    queryKey: ["variableWithId", variableId],
    queryFn: () => fethcer({ mode: "variableWithId", id: variableId }),
  });

  if (isLoading) {
    return <Loader />;
  }
  if (!data || !data.length || error) {
    return <ErrorSection error={error} />;
  }
  return (
    <>
      <section>
        <div className="container--custom">
          <h1 className="text-2xl font-bold text-slate-900">
            {data[0].ElementName}
          </h1>
          <VariableList data={data} />
        </div>
      </section>
    </>
  );
};

export default VariableWithId;
