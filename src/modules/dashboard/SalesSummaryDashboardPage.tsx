import React, { useMemo, useState, useEffect } from "react";
import {
  Alert,
  Card,
  Col,
  Empty,
  Row,
  Select,
  Space,
  Spin,
  Typography,
} from "antd";
import type { NormalizedSale } from "@/constants/config";
import { useSales } from "@/redux/hook/useSales";
import { normalizeSaleRow } from "./components/salesNormalizer";
import { groupTotals, totalsOf, ZERO_TOTALS } from "./components/aggregations";
import SummaryBlock from "@/components/ui/SummaryCard";
import CustomerSummaryTable from "./components/CustomerSummaryTable";

const { Text } = Typography;

const CITY_ORDER = ["MDY", "YGN", "NPT"] as const;
const REGION_ORDER = ["EAST", "SOUTH", "NORTH", "WEST"] as const;

const ACCENTS = {
  ALL: "#1677ff",
  MDY: "#00b96b",
  YGN: "#722ed1",
  NPT: "#fa8c16",
  EAST: "#1677ff",
  SOUTH: "#13c2c2",
  NORTH: "#722ed1",
  WEST: "#fa541c",
} as const;

const SalesSummaryDashboardPage: React.FC = () => {
  const { rows, status, error } = useSales();

  const [country, setCountry] = useState<string | undefined>(undefined);
  const [city, setCity] = useState<string | undefined>(undefined);

  const normalized: NormalizedSale[] = useMemo(
    () => rows.map(normalizeSaleRow),
    [rows]
  );

  const availableCountries = useMemo(() => {
    const set = new Set(normalized.map((r) => r.country).filter(Boolean));
    return Array.from(set).sort();
  }, [normalized]);

  const availableCitiesForCountry = useMemo(() => {
    const set = new Set(
      normalized
        .filter((r) => (country ? r.country === country : true))
        .map((r) => r.city)
        .filter(Boolean)
    );

    const arr = Array.from(set);

    const orderedCities = CITY_ORDER.filter((c) => set.has(c));
    const orderedSet = new Set<string>(orderedCities);
    const rest = arr.filter((c) => !orderedSet.has(c)).sort();

    return [...orderedCities, ...rest];
  }, [normalized, country]);

  useEffect(() => {
    if (!country && availableCountries.length === 1)
      setCountry(availableCountries[0]);
  }, [availableCountries, country]);

  useEffect(() => {
    setCity(undefined);
  }, [country]);

  const isLoading = status === "loading" || status === "idle";

  const countryFiltered = useMemo(
    () => normalized.filter((r) => (country ? r.country === country : true)),
    [normalized, country]
  );

  const cityFiltered = useMemo(
    () => countryFiltered.filter((r) => (city ? r.city === city : true)),
    [countryFiltered, city]
  );

  const mode = useMemo(() => {
    if (!country) return "none";
    if (country && !city) return "country-only";
    return "country-city";
  }, [country, city]);

  const allTotalsWithinCountry = useMemo(
    () => totalsOf(countryFiltered),
    [countryFiltered]
  );

  const cityTotalsWithinCountry = useMemo(() => {
    return groupTotals(countryFiltered, (r) => r.city || "UNKNOWN");
  }, [countryFiltered]);

  const regionTotalsWithinSelectedCity = useMemo(() => {
    return groupTotals(cityFiltered, (r) => r.region || "UNKNOWN");
  }, [cityFiltered]);

  const bonusRows = useMemo(
    () => (city ? cityFiltered : countryFiltered),
    [city, cityFiltered, countryFiltered]
  );

  return (
    <Space direction="vertical" size={16} style={{ width: "100%" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: 12,
        }}
      >
        <div>
          <div style={{ fontSize: 22, fontWeight: 900, letterSpacing: 0.2 }}>
            Sales Summary Dashboard
          </div>
        </div>
        <Text type="secondary">Rows: {normalized.length}</Text>
      </div>

      <Card
        style={{ borderRadius: 12, boxShadow: "0 6px 18px rgba(0,0,0,0.06)" }}
        bodyStyle={{ padding: 16 }}
      >
        <Space wrap size={16}>
          <div>
            <Text type="secondary">Country</Text>
            <br />
            <Select
              style={{ width: 240 }}
              placeholder="Select Country"
              value={country}
              onChange={(v) => setCountry(v)}
              allowClear
              options={availableCountries.map((c) => ({ value: c, label: c }))}
            />
          </div>

          <div>
            <Text type="secondary">City</Text>
            <br />
            <Select
              style={{ width: 240 }}
              placeholder="Select City"
              value={city}
              onChange={(v) => setCity(v)}
              allowClear
              disabled={!country}
              options={availableCitiesForCountry.map((c) => ({
                value: c,
                label: c,
              }))}
            />
          </div>

          <div style={{ paddingTop: 20 }}>
            <Text type="secondary">
              Mode:{" "}
              <b>
                {mode === "none"
                  ? "No Filter"
                  : mode === "country-only"
                  ? "Country Only"
                  : "Country + City"}
              </b>
            </Text>
          </div>
        </Space>
      </Card>

      {error ? <Alert type="error" message={error} showIcon /> : null}

      {isLoading ? (
        <Card style={{ borderRadius: 12 }}>
          <Spin />
        </Card>
      ) : !country ? (
        <Card style={{ borderRadius: 12 }}>
          <Empty description="Select a country to view summaries." />
        </Card>
      ) : (
        <>
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={24} lg={12} xl={12}>
              <SummaryBlock
                title="ALL Summary"
                totals={allTotalsWithinCountry}
                accent={ACCENTS.ALL}
              />
            </Col>

            {mode === "country-only" ? (
              <>
                {CITY_ORDER.map((c) => (
                  <Col key={c} xs={24} sm={24} lg={12} xl={12}>
                    <SummaryBlock
                      title={`${c} Summary`}
                      totals={cityTotalsWithinCountry[c] ?? ZERO_TOTALS}
                      accent={ACCENTS[c]}
                    />
                  </Col>
                ))}
              </>
            ) : (
              <>
                {REGION_ORDER.map((r) => (
                  <Col key={r} xs={24} sm={24} lg={12} xl={12}>
                    <SummaryBlock
                      title={`${
                        r.charAt(0) + r.slice(1).toLowerCase()
                      } Summary`}
                      totals={regionTotalsWithinSelectedCity[r] ?? ZERO_TOTALS}
                      accent={ACCENTS[r]}
                    />
                  </Col>
                ))}
              </>
            )}
          </Row>

          <CustomerSummaryTable
            rows={bonusRows}
            titleSuffix={city ? `(City: ${city})` : `(Country: ${country})`}
          />
        </>
      )}
    </Space>
  );
};

export default SalesSummaryDashboardPage;
