import React, { useMemo } from "react";
import { Card, Table, Typography } from "antd";
import type { NormalizedSale, Totals } from "@/constants/config";
import { groupTotals } from "./aggregations";

const { Text } = Typography;

export default function CustomerSummaryTable({
  rows,
  titleSuffix,
}: {
  rows: NormalizedSale[];
  titleSuffix: string;
}) {
  const data = useMemo(() => {
    const byCustomer = groupTotals(
      rows,
      (r) => r.customer || "Unknown"
    ) as Record<string, Totals>;
    const arr = Object.entries(byCustomer).map(([customer, totals]) => ({
      key: customer,
      customer,
      ...totals,
    }));
    arr.sort((a, b) => b.net - a.net);
    return arr;
  }, [rows]);

  return (
    <Card
      style={{ borderRadius: 12, boxShadow: "0 6px 18px #0000000f" }}
      title={`(Bonus) Summary Metrics by Customer ${titleSuffix}`}
      extra={<Text type="secondary">Gross / Discount / Tax / Net</Text>}
    >
      <Table
        size="small"
        dataSource={data}
        pagination={{ pageSize: 10 }}
        columns={[
          { title: "Customer", dataIndex: "customer", key: "customer" },
          {
            title: "Total Gross",
            dataIndex: "gross",
            key: "gross",
            align: "right",
            render: (v) => Number(v).toLocaleString(),
          },
          {
            title: "Total Discount",
            dataIndex: "discount",
            key: "discount",
            align: "right",
            render: (v) => Number(v).toLocaleString(),
          },
          {
            title: "Total Tax",
            dataIndex: "tax",
            key: "tax",
            align: "right",
            render: (v) => Number(v).toLocaleString(),
          },
          {
            title: "Total Net",
            dataIndex: "net",
            key: "net",
            align: "right",
            render: (v) => <b>{Number(v).toLocaleString()}</b>,
          },
        ]}
      />
    </Card>
  );
}
