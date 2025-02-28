// components/GridComponent.tsx
"use client";

import { AgGridReact } from "ag-grid-react";
import { useEffect, useMemo, useState } from "react";
import type { ColDef, IDateFilterParams } from "ag-grid-community";
import { ModuleRegistry, RowSelectionOptions } from "ag-grid-community";
import { AgChartsEnterpriseModule } from "ag-charts-enterprise";
import {
  AllEnterpriseModule,
  LicenseManager,
  ValidationModule,
} from "ag-grid-enterprise";
import { toast } from "react-toastify";

ModuleRegistry.registerModules([
  ValidationModule,
  AllEnterpriseModule.with(AgChartsEnterpriseModule),
]);

LicenseManager.setLicenseKey(process.env.NEXT_PUBLIC_AG_GRID_LICENSE || "");

const CustomButtonComponent = () => {
  return (
    <button onClick={() => toast.success("Message Send Successfully")}>
      Connect
    </button>
  );
};

const GridComponent = () => {
  const filterParams: IDateFilterParams = {
    comparator: (filterLocalDateAtMidnight: Date, cellValue: string) => {
      if (!cellValue) return -1; // Treat empty cells as earlier dates

      // Convert the cell value (string) to a date object
      const dateParts = cellValue.split("/");
      const cellDate = new Date(
        Number(dateParts[2]), // Year
        Number(dateParts[1]) - 1, // Month (0-based index)
        Number(dateParts[0]) // Day
      );

      if (filterLocalDateAtMidnight.getTime() === cellDate.getTime()) {
        return 0;
      }
      return cellDate < filterLocalDateAtMidnight ? -1 : 1;
    },
    minValidYear: 1900,
    maxValidYear: 2100,
    inRangeFloatingFilterDateFormat: "DD MMM YYYY",
  };

  const [rowData, setRowData] = useState<any[]>([]);

  const [columnDefs, setColumnDefs] = useState<ColDef[]>([
    { field: "id" },
    { field: "name", filter: "agTextColumnFilter" },
    { field: "email" },
    { field: "date", filter: "agDateColumnFilter", filterParams: filterParams },
    { field: "contact" },
    { field: "role" },
    { field: "department", filter: true },
    { field: "salary" },
    { field: "region" },
    { field: "employee" },
    {
      field: "button",
      cellRenderer: CustomButtonComponent,
      flex: 2,
      filter: false,
    },
  ]);

  const [defaultColDef, setDefaultColDef] = useState({
    flex: 2,
    filter: true,
  });

  useEffect(() => {
    fetch("https://dummyjson.com/c/4ba4-89de-4112-9d40") // Fetch data from server
      .then((result) => result.json()) // Convert to JSON
      .then((rowData) => setRowData(rowData)); // Update state of `rowData`
  }, []);

  const pagination = true;

  const paginationPageSize = 10;

  const paginationPageSizeSelector = [5, 10, 20, 50, 100];

  const cellSelection = true;

  const enableCharts = true;

  const rowSelection: RowSelectionOptions = {
    mode: "multiRow",
    headerCheckbox: true,
  };

  const statusBar = useMemo(() => {
    return {
      statusPanels: [
        { statusPanel: "agTotalAndFilteredRowCountComponent", align: "right" },
        { statusPanel: "agTotalRowCountComponent", align: "center" },
        { statusPanel: "agFilteredRowCountComponent", align: "left" },
        { statusPanel: "agSelectedRowCountComponent" },
        { statusPanel: "agAggregationComponent" },
      ],
    };
  }, []);

  return (
    <div className="bg-[images.jpeg] bg-black">
      <div>
        <h1 className="text-center font-bold text-3xl py-10">
          Employee Management
        </h1>
      </div>
      <div style={{ height: "70vh", width: "100%" }}>
        <AgGridReact
          rowData={rowData}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          pagination={pagination}
          paginationPageSize={paginationPageSize}
          paginationPageSizeSelector={paginationPageSizeSelector}
          enableCharts={enableCharts}
          cellSelection={cellSelection}
          statusBar={statusBar}
          // rowSelection={rowSelection}
        />
      </div>
      <h1 className="font-bold uppercase text-2xl text-center py-5">
        AG Grid Enterprise Feature Using Sample API
      </h1>
    </div>
  );
};

export default GridComponent;
