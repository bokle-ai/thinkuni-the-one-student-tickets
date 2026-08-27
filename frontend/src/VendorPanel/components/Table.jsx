import React from "react";
import PropTypes from "prop-types";
import { useTable, useSortBy } from "react-table";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSort,
  faSortUp,
  faSortDown,
} from "@fortawesome/free-solid-svg-icons";

const TableComponent = ({ tableData }) => {
  const columns = React.useMemo(
    () => [
      { Header: "Product Name", accessor: "productName" },
      { Header: "Date & Time", accessor: "dateTime" },
      { Header: "Quantity", accessor: "quantity" },
      { Header: "Price", accessor: "price" },
      { Header: "Amount", accessor: "amount" },
    ],
    []
  );

  const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
    useTable(
      {
        columns,
        data: tableData,
      },
      useSortBy
    );

  return (
    <div className="overflow-x-auto">
      <table
        {...getTableProps()}
        className="w-full mt-5 table-auto border-collapse"
      >
        <thead className="bg-gray-200">
          {headerGroups.map((headerGroup, index) => (
            <tr
              {...headerGroup.getHeaderGroupProps()}
              key={headerGroup.id || index}
            >
              {headerGroup.headers.map((column, index) => (
                <th
                  {...column.getHeaderProps(column.getSortByToggleProps())}
                  key={column.id || index}
                  className="px-4 py-2 border-b border-gray-300 text-left text-gray-600 font-semibold cursor-pointer"
                >
                  {column.render("Header")}
                  <FontAwesomeIcon
                    icon={
                      column.isSorted
                        ? column.isSortedDesc
                          ? faSortDown
                          : faSortUp
                        : faSort
                    }
                    className="ml-2"
                  />
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody {...getTableBodyProps()}>
          {rows.map((row, index) => {
            prepareRow(row);
            return (
              <tr {...row.getRowProps()} key={row.id || index} className="">
                {row.cells.map((cell) => (
                  <td
                    {...cell.getCellProps()}
                    key={cell.column.id}
                    className="p-4 border-b border-gray-300"
                  >
                    {cell.render("Cell")}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

TableComponent.propTypes = {
  tableData: PropTypes.arrayOf(
    PropTypes.shape({
      productName: PropTypes.string.isRequired,
      dateTime: PropTypes.string.isRequired,
      quantity: PropTypes.number.isRequired,
      price: PropTypes.number.isRequired,
      amount: PropTypes.number.isRequired,
    })
  ).isRequired,
};

export default TableComponent;
