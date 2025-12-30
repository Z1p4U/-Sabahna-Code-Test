import React from "react";
import { BrowserRouter } from "react-router-dom";
import { ConfigProvider } from "antd";
import DashboardLayout from "./layout/DashboardLayout";
import Path from "./routes/Path";

export default function App() {
  return (
    <ConfigProvider theme={{ token: { borderRadius: 12, fontSize: 14 } }}>
      <BrowserRouter>
        <DashboardLayout>
          <Path />
        </DashboardLayout>
      </BrowserRouter>
    </ConfigProvider>
  );
}
