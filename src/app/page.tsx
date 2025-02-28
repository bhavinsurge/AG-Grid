"use client";

import { useState } from "react";
import { AgGridReact } from "ag-grid-react";
import { AgChartsEnterpriseModule } from "ag-charts-enterprise";
import {
  ModuleRegistry,
  themeQuartz,
  RowSelectionOptions,
  SideBarDef,
} from "ag-grid-community";

import {
  DateFilterModule,
  TextFilterModule,
  ValidationModule,
  AllEnterpriseModule,
  LicenseManager,
} from "ag-grid-enterprise";
import { colDefs, rowData } from "../components/page";

ModuleRegistry.registerModules([
  DateFilterModule,
  TextFilterModule,
  ValidationModule,
  AllEnterpriseModule.with(AgChartsEnterpriseModule),
]);
LicenseManager.setLicenseKey(process.env.NEXT_PUBLIC_AG_GRID_LICENSE || "");



export default function Home() {
  const [defaultColDef] = useState({
    flex: 2,
    minWidth: 100,
    // allow every column to be aggregated
    enableValue: true,
    // allow every column to be grouped
    enableRowGroup: true,
    // allow every column to be pivoted
    enablePivot: true,
    filter: true,
  });

  const [statusBar] = useState({
    statusPanels: [
      {
        statusPanel: "agTotalAndFilteredRowCountComponent",
        align: "left",
      },
    ],
  });

  const pagination = true;

  const paginationPageSize = 10;

  const paginationPageSizeSelector = [5, 10, 20, 50, 100];

  const enableCharts = true;

  const cellSelection = true;

  const pivotMode = true;

  const rowSelection: RowSelectionOptions = {
    mode: "multiRow",
    headerCheckbox: true,
  };

  const myTheme = themeQuartz.withParams({
    backgroundColor: "rgb(249, 245, 227)",
    foregroundColor: "rgb(126, 46, 132)",
    headerTextColor: "rgb(255, 255, 255)",
    headerBackgroundColor: "rgb(5, 112, 252)",
    oddRowBackgroundColor: "rgb(0, 0, 0, 0.03)",
    headerColumnResizeHandleColor: "rgb(126, 46, 132)",
    // For Side bar
    sideBarBackgroundColor: "#08f3",
    sideButtonBarBackgroundColor: "#fff6",
    sideButtonBarTopPadding: 20,
    sideButtonSelectedUnderlineColor: "orange",
    sideButtonTextColor: "#0009",
    sideButtonHoverBackgroundColor: "#fffa",
    sideButtonSelectedBackgroundColor: "#08f1",
    sideButtonHoverTextColor: "#000c",
    sideButtonSelectedTextColor: "#000e",
    sideButtonSelectedBorder: false,
  });

  const sideBar: SideBarDef = {
    toolPanels: [
      {
        id: "columns",
        labelDefault: "Columns",
        labelKey: "columns",
        iconKey: "columns",
        toolPanel: "agColumnsToolPanel",
        minWidth: 225,
        width: 225,
        maxWidth: 225,
      },
      {
        id: "filters",
        labelDefault: "Filters",
        labelKey: "filters",
        iconKey: "filter",
        toolPanel: "agFiltersToolPanel",
        minWidth: 225,
        maxWidth: 225,
        width: 225,
      },
    ],
    position: "right",
    defaultToolPanel: "null",
  };

  return (
    <>
      <div>
        <h1 className="font-bold uppercase">
          AG Grid Enterprise Feature Testing
        </h1>
        <h1 className="text-center font-bold text-3xl mt-10 mb-10">
          Employee Management
        </h1>
      </div>
      <div style={{ height: "80vh", width: "100%" }}>
        <AgGridReact
          pagination={pagination}
          paginationPageSize={paginationPageSize}
          paginationPageSizeSelector={paginationPageSizeSelector}
          rowData={rowData}
          columnDefs={colDefs}
          defaultColDef={defaultColDef}
          statusBar={statusBar}
          rowSelection={rowSelection}
          enableCharts={enableCharts}
          cellSelection={cellSelection}
          theme={myTheme}
          sideBar={sideBar}
          // theme={themeBalham}
        />
      </div>
    </>
  );
}
