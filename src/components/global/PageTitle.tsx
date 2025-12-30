import React from "react";
import { Space, Typography } from "antd";

const { Title, Text } = Typography;

export function PageTitle(props: {
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
}) {
  const { title, subtitle, right } = props;

  return (
    <div
      style={{
        display: "flex",
        gap: 16,
        alignItems: "flex-start",
        justifyContent: "space-between",
      }}
    >
      <div>
        <Title level={3} style={{ margin: 0 }}>
          {title}
        </Title>
        {subtitle ? <Text type="secondary">{subtitle}</Text> : null}
      </div>
      {right ? <Space align="center">{right}</Space> : null}
    </div>
  );
}
