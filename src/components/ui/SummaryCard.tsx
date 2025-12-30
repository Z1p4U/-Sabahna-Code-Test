import React from "react";
import { Card, Divider, Space, Typography } from "antd";
import {
  ArrowUpRight,
  ReceiptText,
  Percent,
  Landmark,
  Wallet,
} from "lucide-react";
import type { Totals } from "@/constants/config";

const { Text } = Typography;

const format = (n: number) => Number(n || 0).toLocaleString();

function Metric({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
}) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div
        style={{
          width: 34,
          height: 34,
          borderRadius: 10,
          background: "rgba(0,0,0,0.04)",
          display: "grid",
          placeItems: "center",
        }}
      >
        {icon}
      </div>
      <div style={{ lineHeight: 1.1 }}>
        <Text type="secondary" style={{ fontSize: 12 }}>
          {label}
        </Text>
        <div style={{ fontSize: 18, fontWeight: 700 }}>{format(value)}</div>
      </div>
    </div>
  );
}

export default function SummaryBlock({
  title,
  totals,
  accent,
}: {
  title: string;
  totals: Totals;
  accent: string; // e.g. "#1677ff"
}) {
  return (
    <Card
      styles={{
        body: {
          padding: 18,
          borderLeft: `4px solid ${accent}`,
          borderRadius: 12,
        },
      }}
      style={{
        borderRadius: 12,
        boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
      }}
    >
      <div
        style={{ display: "flex", justifyContent: "space-between", gap: 12 }}
      >
        <div>
          <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: 0.2 }}>
            {title}
          </div>
          <Text type="secondary" style={{ fontSize: 12 }}>
            Sales Totals
          </Text>
        </div>

        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: 10,
            background: `${accent}1a`,
            display: "grid",
            placeItems: "center",
          }}
        >
          <ArrowUpRight size={18} />
        </div>
      </div>

      <Divider style={{ margin: "14px 0" }} />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <Metric
          icon={<ReceiptText size={16} />}
          label="Total Gross"
          value={totals.gross}
        />
        <Metric
          icon={<Percent size={16} />}
          label="Total Discount"
          value={totals.discount}
        />
        <Metric
          icon={<Landmark size={16} />}
          label="Total Tax"
          value={totals.tax}
        />
        <Metric
          icon={<Wallet size={16} />}
          label="Total Net"
          value={totals.net}
        />
      </div>
    </Card>
  );
}
