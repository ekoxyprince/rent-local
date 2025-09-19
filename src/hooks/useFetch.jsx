import { fetchApi } from "@/services/api";
import { useQuery } from "@tanstack/react-query";

const useFetch = (url, key) => {
  return useQuery({
    queryKey: [key],
    queryFn: () => fetchApi(url).then((resp) => resp.data),
  });
};
export default useFetch;
