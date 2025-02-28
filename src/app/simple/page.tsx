"use client";

import { useEffect, useState } from "react";
import { AgGridReact } from "ag-grid-react"; // React Data Grid Component
import { ClientSideRowModelModule } from "ag-grid-community";
import { ColDef } from "ag-grid-community";
import { ModuleRegistry } from "ag-grid-community";
import { rowData, colDefs } from "../../components/page";

ModuleRegistry.registerModules([ClientSideRowModelModule]);

export default function Home() {
  // Column Definitions: Defines the columns to be displayed.
  //   const [colDefs] = useState<ColDef[]>([
  //     { field: "id" },
  //     { field: "name" },
  //     { field: "email" },
  //     { field: "dob" },
  //     { field: "contact" },
  //     { field: "role" },
  //     { field: "departement" },
  //     { field: "salary" },
  //     { field: "region" },
  //     { field: "employee" },
  //   ]);
  // Row Data: The data to be displayed.
  //   const [rowData] = useState([
  //     {
  //       id: 1,
  //       name: "Bhavin",
  //       email: "bhavin@gmail.com",
  //       dob: "2002-10-11",
  //       contact: 1234567890,
  //       role: "CO-Founder",
  //       departement: "Executive Office",
  //       salary: 2022750,
  //       region: "Ahmedabad",
  //       employee: true,
  //     },
  //     {
  //       id: 2,
  //       name: "Harsh",
  //       email: "harsh@gmail.com",
  //       dob: "2001-10-12",
  //       contact: 1234567890,
  //       role: "CEO",
  //       departement: "Executive Office ",
  //       salary: 5000000,
  //       region: "Ahmedabad",
  //       employee: true,
  //     },
  //     {
  //       id: 3,
  //       name: "Varun",
  //       email: "varun@gmail.com",
  //       dob: "2004-07-15",
  //       contact: 1234567890,
  //       role: "COO",
  //       departement: "Executive Office",
  //       salary: 1560000,
  //       region: "Ahmedabad",
  //       employee: true,
  //     },
  //     {
  //       id: 4,
  //       name: "Shania",
  //       email: "shania@gmail.com",
  //       dob: "1999-12-11",
  //       contact: 1234567890,
  //       role: "Accountant",
  //       departement: "HRM",
  //       salary: 2010000,
  //       region: "Ahmedabad",
  //       employee: true,
  //     },
  //     {
  //       id: 5,
  //       name: "Jay",
  //       email: "jay@gmail.com",
  //       dob: "1996-10-10",
  //       contact: 1234567890,
  //       role: "Team Manager",
  //       departement: "Production",
  //       salary: 98700,
  //       region: "Ahmedabad",
  //       employee: true,
  //     },
  //     {
  //       id: 6,
  //       name: "Nainy",
  //       email: "Nainy@gmail.com",
  //       dob: "2001-08-25",
  //       contact: 1234567890,
  //       role: "Project Manager",
  //       departement: "Production",
  //       salary: 108700,
  //       region: "Ahmedabad",
  //       employee: true,
  //     },
  //     {
  //       id: 7,
  //       name: "Herry",
  //       email: "herry@gmail.com",
  //       dob: "2003-04-14",
  //       contact: 1234567890,
  //       role: "Assistant Project Manager",
  //       departement: "Production",
  //       salary: 106700,
  //       region: "Ahmedabad",
  //       employee: true,
  //     },
  //     {
  //       id: 8,
  //       name: "Parker",
  //       email: "parker@gmail.com",
  //       dob: "1999-11-27",
  //       contact: 1234567890,
  //       role: "Team Leader",
  //       departement: "Production",
  //       salary: 90000,
  //       region: "Ahmedabad",
  //       employee: true,
  //     },
  //     {
  //       id: 9,
  //       name: "Ronny",
  //       email: "ronny@gmail.com",
  //       dob: "2000-05-10",
  //       contact: 1234567890,
  //       role: "Team Leader",
  //       departement: "Production",
  //       salary: 90000,
  //       region: "Ahmedabad",
  //       employee: false,
  //     },
  //   ]);

  const [defaultColDef] = useState({
    flex: 1,
  });

  const [statusBar] = useState({
    statusPanels: [
      {
        statusPanel: "agTotalAndFilteredRowCountComponent",
        align: "left",
      },
    ],
  });

  return (
    <div>
      <h1 className="font-bold uppercase">AG Grid Community Feature Testing</h1>
      <h1 className="text-center font-bold text-3xl mt-20 mb-10">
        Employee Management
      </h1>
      <div style={{ height: "100vh", width: "100%" }}>
        <AgGridReact
          rowData={rowData}
          columnDefs={colDefs}
          defaultColDef={defaultColDef}
          //   statusBar={statusBar}
        />
      </div>
    </div>
  );
}
