import { useQuery } from "@tanstack/react-query";
import fethcer from "../fethcer";
import VariablesList from "../components/VariablesList";
import Loader from "../components/Loader";
import ErrorSection from "../components/ErrorSection";

const Variables = () => {
  const { data, error, isLoading } = useQuery({
    queryKey: ["variables"],
    queryFn: () => fethcer({ mode: "variables" }),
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
          <VariablesList variables={data} />
        </div>
      </section>
    </>
  );
};

export default Variables;
