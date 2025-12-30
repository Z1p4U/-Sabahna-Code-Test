import React, { useMemo } from "react";
import { Col, Row } from "antd";
import SummaryCard from "@/components/ui/SummaryCard";
import type { NormalizedSale, Totals } from "@/constants/config";
import { groupTotals, totalsOf, ZERO_TOTALS } from "./aggregations";

const CITY_ORDER = ["MDY", "YGN", "NPT"] as const;

const ACCENTS: Record<string, string> = {
  ALL: "#6366f1d9",
  MDY: "#22c55ed9",
  YGN: "#a855f7d9",
  NPT: "#f97316e6",
};

export default function SalesSummaryCards(props: { rows: NormalizedSale[] }) {
  const allTotals: Totals = useMemo(() => totalsOf(props.rows), [props.rows]);
  const cityTotals = useMemo(
    () => groupTotals(props.rows, (r) => r.city || "UNKNOWN"),
    [props.rows]
  );

  return (
    <Row gutter={[16, 16]}>
      <Col xs={24} lg={12}>
        <SummaryCard
          title="ALL Summary"
          totals={allTotals}
          accent={ACCENTS.ALL}
        />
      </Col>

      {CITY_ORDER.map((c) => (
        <Col key={c} xs={24} lg={12}>
          <SummaryCard
            title={`${c} Summary`}
            totals={cityTotals[c] ?? ZERO_TOTALS}
            accent={ACCENTS[c]}
          />
        </Col>
      ))}
    </Row>
  );
}
