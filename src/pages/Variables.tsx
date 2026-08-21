import { useQuery } from "@tanstack/react-query";
import fethcer from "../fethcer";
import VariablesList from "../components/VariablesList";

const Variables = () => {
  const { data, error, isLoading } = useQuery({
    queryKey: ["variables"],
    queryFn: () => fethcer({ mode: "variables" }),
  });
  console.log(data, error, isLoading);
  if (!data) {
    return (
      <>
        <p>Сталась помилка, спробуйте ще раз</p>
      </>
    );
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
