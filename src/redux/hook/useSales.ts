import { useCallback, useEffect, useMemo } from "react";
import { loadSales } from "../service/salesSlice";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../store";
import { ApiSaleRow } from "@/constants/config";

export function useSales() {
  const useAppDispatch = () => useDispatch<AppDispatch>();
  const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

  const dispatch = useAppDispatch();
  const { rows, status, error } = useAppSelector((s) => s.sales);

  useEffect(() => {
    if (status === "idle") dispatch(loadSales());
  }, [dispatch, status]);

  const refresh = useCallback(() => {
    dispatch(loadSales());
  }, [dispatch]);

  const safeRows: ApiSaleRow[] = useMemo(() => rows ?? [], [rows]);

  return { rows: safeRows, status, error, refresh };
}
