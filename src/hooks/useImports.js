import { useQuery } from "@tanstack/react-query";
import api from "../api/axios";

export function useImports(page, limit) {
  return useQuery({
    queryKey: ["imports", page],
    queryFn: async () => {
      const res = await api.get(
        `/v1/logs/getAllimportLogs?page=${page}&limit=${limit}`
      );
      return res.data;
    },
  });
}
