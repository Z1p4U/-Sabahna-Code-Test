import React from "react";
import { Layout } from "antd";

const { Header, Content } = Layout;

export default function DashboardLayout(props: { children: React.ReactNode }) {
  return (
    <Layout style={{ minHeight: "100vh", background: "transparent" }}>
      <Header
        style={{
          background: "#ffffffb3",
          backdropFilter: "blur(10px)",
          borderBottom: "1px solid #0f172a0f",
          position: "sticky",
          top: 0,
          zIndex: 10,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingInline: 20,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 12,
              background: "linear-gradient(135deg, #6366f1f2, #22c55ed9)",
              boxShadow: "0 10px 20px #6366f12e",
            }}
          />
          <div style={{ fontWeight: 900, letterSpacing: 0.2 }}>SalesDash</div>
        </div>
        <div style={{ color: "rgba(15,23,42,0.55)", fontSize: 12 }}>
          Sales Summary Dashboard
        </div>
      </Header>

      <Content
        style={{ padding: 24, maxWidth: 1200, width: "100%", margin: "0 auto" }}
      >
        {props.children}
      </Content>
    </Layout>
  );
}
