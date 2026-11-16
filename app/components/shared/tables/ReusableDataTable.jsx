// "use client";
// import React, { useState, useEffect } from "react";
// import { FiFilter, FiSearch } from "react-icons/fi";
// import { MdOutlineSort } from "react-icons/md";
// import Select from "react-select";
// import Button from "../buttonComponent/Button";
// import Image from "next/image";
// import sketch from "../../../../public/images/sketch.jpg";
// import { useRouter } from "next/navigation";
// import InputField from "../input/InputField";
// import { IoIosClose } from "react-icons/io";
// import axios from "axios";
// import CenterModal from "../../modals/CenterModal";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import Loader from "../Loader";
// import * as XLSX from "xlsx";
// import { saveAs } from "file-saver";
// import { DateRange } from "react-date-range";
// import "react-date-range/dist/styles.css";
// import "react-date-range/dist/theme/default.css";
// import { FaWindowClose } from "react-icons/fa";
// import { HiDotsVertical } from "react-icons/hi";
// import CustomizeTableModal from "./CustomizeTableModal";

// function ReusableDataTable({
//   apiEndpoint,
//   initialData,
//   headers,
//   sortedBy,
//   btnText,
//   btnTextClick,
//   dataTransformer,
//   onClickRow,
//   filters,
//   pagination,
//   filterParams,
//   userId,
//   role,
// }) {
//   const [data, setData] = useState(initialData || []);
//   const [dataId, setDataId] = useState([]);
//   const [filteredData, setFilteredData] = useState([]);
//   const [dataCheck, setDataCheck] = useState(null);
//   const [downloadData, setDownloadData] = useState();
//   const [loading, setLoading] = useState(false);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [perPage, setPerPage] = useState(5);
//   const [sortField, setSortField] = useState(sortedBy?.field || "");
//   const [isLoading, setIsLoading] = useState(true);
//   const [sortDirection, setSortDirection] = useState(
//     sortedBy?.direction || "asc"
//   );
//   const [searchTerm, setSearchTerm] = useState("");
//   const [paginationLinks, setPaginationLinks] = useState(null);

//   const [logSearch, setLogSearch] = useState(false);
//   const [dateFilterOpen, setDateFilterOpen] = useState(false);
//   const [filterOptions, setFilterOptions] = useState(false);
//   const [customiseOption, setCustomizeOption] = useState(false);
//   const [customiseTableModal, setCustomizeTableModal] = useState(false);
//   const [dateRange, setDateRange] = useState([
//     {
//       startDate: null,
//       endDate: null,
//       key: "selection",
//     },
//   ]);
//   const [status, setStatus] = useState(" ");
//   const toggleDateFilter = () => {
//     setDateFilterOpen(!dateFilterOpen);
//   };

//   const handleDownload = () => {
//     let x = `${apiEndpoint}?page=${1}&per_page=${downloadData}`;

//     if (dateRange && dateRange.length > 0) {
//       if (
//         dateRange[0].startDate instanceof Date &&
//         dateRange[0].endDate instanceof Date
//       ) {
//         // const startDate = dateRange[0].startDate.toISOString();
//         // const endDate = dateRange[0].endDate.toISOString();

//         // Adjust the time zone offset for the start date
//         const startDate = new Date(dateRange[0].startDate);
//         startDate.setDate(startDate.getDate());
//         startDate.setMinutes(
//           startDate.getMinutes() - startDate.getTimezoneOffset()
//         );

//         // Adjust the time zone offset for the end date
//         const endDate = new Date(dateRange[0].endDate);
//         endDate.setDate(endDate.getDate());
//         endDate.setMinutes(endDate.getMinutes() - endDate.getTimezoneOffset());

//         // apiUrl += `&startDate=${startDate}&endDate=${endDate}`;
//         x += `&startDate=${startDate
//           .toISOString()
//           .slice(0, 10)}&endDate=${endDate.toISOString().slice(0, 10)}`;
//       }
//     }

//     if (status != " ") {
//       x += `&status=${status}`;
//     }

//     if (userId && role === "Loan Officer") {
//       x += `&userId=${userId}`;
//     }
//     setLoading(true);

//     axios
//       .get(x, {
//         headers: {
//           Authorization: `Bearer ${user?.data?.token}`,
//         },
//       })
//       .then((data) => {
//         const allData =
//           data?.data?.data?.expenses ||
//           data?.data?.data?.results ||
//           data?.data?.data?.investmentProducts ||
//           data?.data?.data?.investorProfiles ||
//           data?.data?.data?.investments ||
//           data?.data?.data?.assets ||
//           data?.data?.data?.attendances ||
//           data?.data?.data?.leaveRequests ||
//           data?.data.results ||
//           data?.data?.data;
//         const nestedJsonData = allData;

//         function flattenData(data, parentKey = "") {
//           let flattened = {};
//           for (const key in data) {
//             const newKey = parentKey ? `${parentKey}.${key}` : key;
//             if (typeof data[key] === "object") {
//               const nestedFlattened = flattenData(data[key], newKey);
//               flattened = { ...flattened, ...nestedFlattened };
//             } else {
//               flattened[newKey] = data[key];
//             }
//           }
//           return flattened;
//         }
//         const flattenedData = nestedJsonData.map((item) => flattenData(item));

//         const ws = XLSX.utils.json_to_sheet(flattenedData);

//         const wb = XLSX.utils.book_new();
//         XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
//         const excelBlob = XLSX.write(wb, {
//           bookType: "xlsx",
//           type: "array",
//           mimeType:
//             "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
//         });

//         // Create a Blob object
//         const blob = new Blob([excelBlob], {
//           type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
//         });

//         // Trigger the download
//         saveAs(blob, "exported_data.xlsx");
//         setLoading(false);
//       })
//       .catch((error) => {
//         toast.error("An error occurred while fetching data for download.");
//         setLoading(false);
//       });
//   };

//   const router = useRouter();
//   const options = [
//     { value: 5, label: "5" },
//     { value: 10, label: "10" },
//     { value: 20, label: "20" },
//     { value: 50, label: "50" },
//     { value: 100, label: "100" },
//   ];

//   const customStyles = {
//     control: (provided, state) => ({
//       ...provided,
//       minHeight: "30px",

//       width: "100px",
//       fontSize: "14px",
//       borderColor: "#ffffff",
//       boxShadow: state.isFocused ? "none" : provided.boxShadow,
//       "&:hover": {
//         borderColor: "#ffffff",
//       },
//     }),

//     option: (provided, state) => ({
//       ...provided,
//       fontSize: "14px",
//       cursor: "pointer",
//       "&:hover": {
//         backgroundColor: "#f5f5f5",
//       },
//     }),
//   };

//   let user;
//   if (typeof window !== "undefined") {
//     user = JSON.parse(localStorage.getItem("user"));
//   }

//   const fetchData = (page, perPage, field, direction) => {
//     let apiUrl = `${apiEndpoint}?page=${page}&per_page=${perPage}`;
//     if (searchTerm) {
//       apiUrl += `&search=${searchTerm}`;
//       if (role === "Pending") {
//         apiUrl += `&status=${"Pending"}`;
//       }

//       if (role === "Overdue") {
//         apiUrl += `&status=${"Overdue"}`;
//       }

//       if (role === "In Progress") {
//         apiUrl += `&status=${"In Progress"}`;
//       }

//       if (userId && role === "Loan Officer") {
//         apiUrl += `&userId=${userId}`;
//       }

//       if (role === "pendingTask") {
//         apiUrl += `&status=${"Pending"}`;
//       }

//       if (role === "completedTask") {
//         apiUrl += `&status=${"Done"}`;
//       }

//       if (role === "unpaid-repayment") {
//         apiUrl += `&status=${"Unpaid"}`;
//       }

//       if (role === "Fully Paid") {
//         apiUrl += `&status=${"Fully Paid"}`;
//       }
//       axios
//         .get(apiUrl, {
//           headers: {
//             Authorization: `Bearer ${user?.data?.token}`,
//           },
//         })
//         .then((data) => {
//           setDataCheck(data);
//           if (typeof dataTransformer === "function") {
//             const transformedData = dataTransformer(
//               data?.data?.data?.repayments ||
//                 data?.data?.results ||
//                 data?.data?.expenses ||
//                 data?.data?.assets ||
//                 data?.data?.data?.LoanApplicationAggregateData ||
//                 data?.data?.data ||
//                 data?.results ||
//                 data?.data?.data?.loanOfficers ||
//                 data?.data?.loanOfficers
//             );
//             setData(transformedData);
//             setPaginationLinks(data?.data.links);

//             setDownloadData(
//               data?.data?.links?.totalDocuments ||
//                 data?.data?.data?.links?.totalDocuments
//             );
//             setLoading(false);
//           } else {
//             setData(
//               data?.data?.data?.repayments ||
//                 data?.data?.results ||
//                 data?.data?.expenses ||
//                 data?.data?.data?.LoanApplicationAggregateData ||
//                 data?.data?.data ||
//                 data.results
//             );

//             setDownloadData(
//               data?.data?.links?.totalDocuments ||
//                 data?.data?.data?.links?.totalDocuments
//             );
//             setPaginationLinks(data?.data?.links);
//             setLoading(false);
//           }
//         })
//         .catch(() => {});
//     } else {
//       setIsLoading(true);
//       if (dateRange && dateRange.length > 0) {
//         if (
//           dateRange[0].startDate instanceof Date &&
//           dateRange[0].endDate instanceof Date
//         ) {
//           // const startDate = dateRange[0].startDate.toISOString();
//           // const endDate = dateRange[0].endDate.toISOString();

//           // Adjust the time zone offset for the start date
//           const startDate = new Date(dateRange[0].startDate);
//           startDate.setDate(startDate.getDate());
//           startDate.setMinutes(
//             startDate.getMinutes() - startDate.getTimezoneOffset()
//           );

//           // Adjust the time zone offset for the end date
//           const endDate = new Date(dateRange[0].endDate);
//           endDate.setDate(endDate.getDate());
//           endDate.setMinutes(
//             endDate.getMinutes() - endDate.getTimezoneOffset()
//           );

//           // apiUrl += `&startDate=${startDate}&endDate=${endDate}`;
//           apiUrl += `&startDate=${startDate
//             .toISOString()
//             .slice(0, 10)}&endDate=${
//             endDate.toISOString().slice(0, 10) + "T23:59:59"
//           }`;
//         }
//       }
//       if (role === "Pending") {
//         apiUrl += `&status=${"Pending"}`;
//       }
//       if (role === "Overdue") {
//         apiUrl += `&status=${"Overdue"}`;
//       }

//       if (role === "In Progress") {
//         apiUrl += `&status=${"In Progress"}`;
//       }

//       if (userId && role === "Loan Officer") {
//         apiUrl += `&userId=${userId}`;
//       }

//       if (role === "pendingTask") {
//         apiUrl += `&status=${"Pending"}`;
//       }

//       if (role === "completedTask") {
//         apiUrl += `&status=${"Done"}`;
//       }

//       if (role === "collectorsReport") {
//         apiUrl += `&roleId=${"65a4321a975ea01d1aefa9a6"}`;
//       }

//       if (status != " ") {
//         apiUrl += `&status=${status}`;
//       }

//       if (role === "unpaid-repayment") {
//         apiUrl += `&status=${"Unpaid"}`;
//       }

//       if (role === "Fully Paid") {
//         apiUrl += `&status=${"Fully Paid"}`;
//       }

//       if (role === "Fully paid") {
//         apiUrl += `&status=${"Fully paid"}`;
//       }
//       axios
//         .get(apiUrl, {
//           headers: {
//             Authorization: `Bearer ${user?.data?.token}`,
//           },
//         })
//         .then((data) => {
//           setDataCheck(data);
//           if (typeof dataTransformer === "function") {
//             const transformedData = dataTransformer(
//               data?.data?.data?.repayments ||
//                 data?.data?.data?.LoanApplicationAggregateData ||
//                 data?.data?.results ||
//                 data?.data?.data ||
//                 data?.data?.expenses ||
//                 data?.results ||
//                 data?.data?.data?.results ||
//                 data?.data?.data?.data?.results ||
//                 data?.data?.data?.loanOfficers ||
//                 data?.data?.loanOfficers
//             );

//             setData(transformedData);
//             setPaginationLinks(
//               data?.data?.links ||
//                 data?.data?.data?.links ||
//                 data?.data?.data?.data?.links
//             );

//             setDownloadData(
//               data?.data?.links?.totalDocuments ||
//                 data?.data?.data?.links?.totalDocuments
//             );
//             setLoading(false);
//           } else {
//             setData(
//               data?.data?.data?.repayments ||
//                 data?.data?.results ||
//                 data?.data?.data ||
//                 data?.data?.expenses ||
//                 data.results ||
//                 data?.data?.data?.results ||
//                 data?.data?.data?.data?.results
//             );
//             setPaginationLinks(
//               data?.data?.links ||
//                 data?.data?.data?.links ||
//                 data?.data?.data?.data?.links
//             );

//             setDownloadData(
//               data?.data?.links?.totalDocuments ||
//                 data?.data?.data?.links?.totalDocuments
//             );
//             setLoading(false);
//           }
//           setLoading(false);
//           setIsLoading(false);
//         })
//         .catch(() => {
//           setTimeout(() => {
//             setIsLoading(false);
//             setLoading(false);
//           }, 2000);
//         });
//     }
//   };

//   const clearFilter = () => {
//     setStatus(" ");
//     fetchData(currentPage, perPage, sortField, sortDirection);
//   };

//   const clearDateFilter = () => {
//     setDateRange([
//       {
//         startDate: null,
//         endDate: null,
//         key: "selection",
//       },
//     ]);
//     window.location.reload();
//   };

//   const handlePageChange = (page, perPage) => {
//     setCurrentPage(page);
//     fetchData(page, perPage, sortField, sortDirection);
//   };

//   const handleSelectChange = (selectedOption) => {
//     setPerPage(selectedOption.value);
//     handlePageChange(1, selectedOption.value);
//   };

//   const handleSort = (field) => {
//     const newSortDirection =
//       field === sortField && sortDirection === "asc" ? "desc" : "asc";
//     setSortField(field);
//     setSortDirection(newSortDirection);
//     fetchData(currentPage, perPage, field, newSortDirection);
//   };

//   const handleSearchChange = (event) => {
//     setSearchTerm(event.target.value);
//   };

//   const handleClearFilters = () => {
//     setStatus("");
//     fetchData(currentPage, perPage, sortField, sortDirection);
//   };

//   useEffect(() => {
//     fetchData(currentPage, perPage, sortField, sortDirection);
//   }, [
//     apiEndpoint,
//     currentPage,
//     perPage,
//     sortField,
//     sortDirection,
//     searchTerm,
//     status,
//   ]);

//   const getPageNumbers = () => {
//     if (!paginationLinks || !paginationLinks.last) return [];

//     const lastLink = paginationLinks.last;
//     const pageMatch = lastLink.match(/[?&]page=([^&]+)/);

//     if (!pageMatch) return [];

//     const totalPages = parseInt(pageMatch[1], 10);
//     const pageNumbers = [];

//     if (totalPages <= 5) {
//       for (let i = 1; i <= totalPages; i++) {
//         pageNumbers.push(i);
//       }
//     } else {
//       if (currentPage <= 3) {
//         for (let i = 1; i <= 5; i++) {
//           pageNumbers.push(i);
//         }
//       } else if (currentPage >= totalPages - 2) {
//         for (let i = totalPages - 4; i <= totalPages; i++) {
//           pageNumbers.push(i);
//         }
//       } else {
//         for (let i = currentPage - 2; i <= currentPage + 2; i++) {
//           pageNumbers.push(i);
//         }
//       }
//     }

//     return pageNumbers;
//   };

//   const handleLogSearch = (state) => {
//     state === "open" ? setLogSearch(true) : setLogSearch(false);
//   };

//   useEffect(() => {
//     if (data?.length > 0) {
//       setDataId(Object.keys(data[0]));
//       // const newData = data.map((item) => ({ ...item }));
//       setFilteredData(data.map((item) => ({ ...item })));
//     }
//   }, [data]);

//   return (
//     <div className="relative w-full mx-auto text-xs font-semibold md:text-sm overflow-x-hidden">
//       <ToastContainer />
//       <div className="">
//         {filters && (
//           <div className="px-4 pt-4 flex flex-col md:flex-row justify-between md:items-center">
//             <div className="flex gap-2 items-center justify-between w-fit">
//               { searchTerm.length < 1 ? null : (
//                 <div className="text-xs font-semibold flex border border-1 items-center mb-4 h-3">
//                   <Select
//                     className="text-xs"
//                     styles={customStyles}
//                     options={options}
//                     value={{ value: perPage, label: perPage }}
//                     onChange={handleSelectChange}
//                     isSearchable={false}
//                   />
//                 </div>
//               )}
//               {searchTerm.length < 1 ? null : (
//                 <div className="flex gap-3 items-center">
//                   <button
//                     onClick={toggleDateFilter}
//                     className="text-xs font-semibold flex gap-2 items-center border border-swGray bg-white py-1.5 px-3 mb-4 rounded-lg hover:bg-swBlue hover:text-white"
//                   >
//                     <FiFilter size={15} />
//                     <p>Filter By Date</p>
//                   </button>
//                 </div>
//               )}
//               {filterParams && (
//                 <div className="flex gap-3 items-center">
//                   <button
//                     onClick={() => {
//                       setFilterOptions(true);
//                     }}
//                     className="text-xs font-semibold flex gap-2 items-center border border-swGray bg-white py-1.5 px-3 mb-4 rounded-lg hover:bg-swBlue hover:text-white"
//                   >
//                     <p>Filter Status</p>
//                   </button>
//                 </div>
//               )}

//               {status != " " ? (
//                 <div className="flex gap-3 items-center">
//                   {" "}
//                   <div className="text-xs font-semibold flex gap-3 items-center">
//                     <p className=" flex gap-2 items-center border border-swGray bg-white py-1.5 px-3 mb-4 rounded-lg">
//                       Status : {status}{" "}
//                       <span>
//                         {" "}
//                         <FaWindowClose
//                           color="red"
//                           size={15}
//                           cursor={"pointer"}
//                           onClick={clearFilter}
//                         />
//                       </span>
//                     </p>
//                   </div>
//                 </div>
//               ) : null}
//               {dateRange && dateRange[0].startDate != null ? (
//                 <div className="flex gap-3 items-center">
//                   {" "}
//                   <div className="flex gap-3 items-center">
//                     <p className="text-xs font-semibold flex gap-2 items-center border border-swGray bg-white py-1.5 px-3 mb-4 rounded-lg">
//                       Date Range :{" "}
//                       {dateRange[0]?.startDate.toISOString().slice(0, 10)} to{" "}
//                       {dateRange[0]?.endDate.toISOString().slice(0, 10)}{" "}
//                       <span>
//                         {" "}
//                         <FaWindowClose
//                           color="red"
//                           size={15}
//                           cursor={"pointer"}
//                           onClick={clearDateFilter}
//                         />
//                       </span>
//                     </p>{" "}
//                   </div>
//                 </div>
//               ) : null}
//             </div>
//             {searchTerm.length < 1 ? null : (
//               <div className="mb-4 flex flex-col gap-2 sm:gap-0 xs:flex-row items-center justify-between w-ful">
//                 <div className="flex justify-center items-center gap-2 w-full">
//                   <InputField
//                     startIcon={<FiSearch size={20} />}
//                     endIcon={
//                       <IoIosClose
//                         size={20}
//                         className="cursor-pointer"
//                         onClick={() => {
//                           setSearchTerm("");
//                           handleLogSearch("close");
//                         }}
//                       />
//                     }
//                     placeholder={"Search..."}
//                     css={`
//                       ${logSearch
//                         ? "translate-x-[3rem] opacity-1 z-10"
//                         : "translate-x-[17rem] -z-10 opacity-0"} transition-all ease-in-out
//                     `}
//                     borderColor="bg-gray-200 "
//                     value={searchTerm}
//                     onChange={handleSearchChange}
//                   />

//                   <div
//                     className={`${
//                       logSearch ? "opacity-0" : "opacity-1"
//                     } bg-white w-fit p-2 rounded-md cursor-pointer border-2 border-transparent hover:border-gray-200 transition-all ease-in-out`}
//                   >
//                     <FiSearch
//                       size={20}
//                       onClick={() => {
//                         handleLogSearch("open");
//                       }}
//                     />
//                   </div>

//                 </div>
//                 <div className="flex">
//                   {btnText ? (
//                     <div>
//                       <Button
//                         className="bg-swBlue text-white md:p-[0.37rem] rounded-md ml-2 whitespace-nowrap"
//                         onClick={btnTextClick}
//                       >
//                         {btnText}
//                       </Button>
//                     </div>
//                   ) : null}
//                   <Button
//                     disabled={loading ? true : false}
//                     className="bg-swBlue text-white md:p-[0.37rem] rounded-md ml-2 whitespace-nowrap"
//                     onClick={handleDownload}
//                   >
//                     <div className="flex gap-1 items-center p-1">
//                       <p className=""> {loading ? "Exporting" : "Export"}</p>
//                     </div>
//                   </Button>
//                 </div>
//                 <div
//                   className="ml-2 p-1 rounded-lg cursor-pointer hover:bg-gray-50 relative"
//                   onClick={() => setCustomizeOption(!customiseOption)}
//                 >
//                   <HiDotsVertical size={20} />
//                   {customiseOption && (
//                     <div className="absolute p-2 rounded-lg bg-white top-full right-0 mt-2 shadow-md w-52">
//                       <p
//                         className="p-2 hover:bg-gray-50"
//                         onClick={() => setCustomizeTableModal(true)}
//                       >
//                         Customize table
//                       </p>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             )}
//           </div>
//         )}
//         {data?.length > 0 && loading == false ? (
//           <div className="overflow-x-auto">
//             <table className="table-auto w-full border-collapse border overflow-hidden">
//               <thead>
//                 <tr>
//                   {headers
//                     .filter((item) => dataId.includes(item.id))
//                     .map((header) => (
//                       <th
//                         key={header.id}
//                         className={`capitalize text-md px-4 py-6 bg-gray-50 text-black border-0 font-[500] cursor-pointer text-start whitespace-nowrap ${
//                           header.id === sortField ? "" : ""
//                         }`}
//                         onClick={() => handleSort(header.id)}
//                       >
//                         {header.label}
//                         {header.id === sortField && (
//                           <span className="ml-1">
//                             {sortDirection === "asc" ? "↑" : "↓"}
//                           </span>
//                         )}
//                       </th>
//                     ))}
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredData.map((item) => (
//                   <tr
//                     onClick={() => {
//                       if (onClickRow) {
//                         setIsLoading(true);
//                         router.push(`${onClickRow}/${item.id || item._id}`);
//                         item?.taskId
//                           ? localStorage.setItem("taskId", item?.taskId)
//                           : null;
//                       }
//                     }}
//                     key={item._id}
//                     className="border pt-2 pb-2 hover:bg-swLightGray"
//                     style={{ cursor: "pointer" }}
//                   >
//                     {headers
//                       .filter((item) => dataId.includes(item.id))
//                       .map((header) => (
//                         <td
//                           key={header.id}
//                           className="px-5 py-4 border font-400 text-xs font-semibold text-swGray border-none"
//                         >
//                           {item[header.id]}
//                         </td>
//                       ))}
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         ) : data?.length == 0 && !isLoading ? (
//           <div className="min-h-500 flex items-center justify-center">
//             <div className="rounded-lg p-8 w-[400px] flex flex-col items-center">
//               <Image src={sketch} alt="company logo" />
//               <p className="text-center text-md">This list is empty</p>
//             </div>
//           </div>
//         ) : null}

//         {pagination && data?.length > 0 && (
//           <div className="mt-4 flex items-center justify-between">
//             <button
//               onClick={() => handlePageChange(currentPage - 1, perPage)}
//               disabled={
//                 !paginationLinks || !paginationLinks.prev || currentPage === 1
//               }
//               className="px-2 py-1 rounded bg-swLightGray text-gray-700 mr-2"
//             >
//               Previous
//             </button>
//             <div>
//               {getPageNumbers().map((pageNumber) => (
//                 <button
//                   key={pageNumber}
//                   onClick={() => handlePageChange(pageNumber, perPage)}
//                   className={`px-3 py-1.5 ${
//                     currentPage === pageNumber
//                       ? "bg-swBlue text-white"
//                       : "bg-swLightGray text-gray-700"
//                   }`}
//                 >
//                   {pageNumber}
//                 </button>
//               ))}
//             </div>
//             <button
//               onClick={() => handlePageChange(currentPage + 1, perPage)}
//               disabled={!paginationLinks || !paginationLinks.next}
//               className="px-2 py-1 rounded bg-swLightGray text-gray-700 ml-2"
//             >
//               Next
//             </button>
//           </div>
//         )}
//       </div>

//       <Loader isOpen={isLoading} />
//       <CenterModal
//         width={"fit-content"}
//         isOpen={dateFilterOpen}
//         onClose={() => {
//           setDateFilterOpen(!dateFilterOpen);
//         }}
//       >
//         <div className="bg-white p-4 border shadow-lg">
//           <div className="text-swBlue text-sm font-semibold pb-4">
//             Filter By Date
//           </div>
//           <div className="w-full items-center">
//             <DateRange
//               startDatePlaceholder="From"
//               endDatePlaceholder="To"
//               editableDateInputs={true}
//               onChange={(item) => {
//                 const adjustedItem = {
//                   ...item.selection,
//                   startDate: new Date(
//                     Date.UTC(
//                       item.selection.startDate.getFullYear(),
//                       item.selection.startDate.getMonth(),
//                       item.selection.startDate.getDate()
//                     )
//                   ),
//                   endDate: new Date(
//                     Date.UTC(
//                       item.selection.endDate.getFullYear(),
//                       item.selection.endDate.getMonth(),
//                       item.selection.endDate.getDate()
//                     )
//                   ),
//                 };
//                 setDateRange([adjustedItem]);
//               }}
//               moveRangeOnFirstSelection={false}
//               ranges={dateRange}
//             />
//           </div>
//           <div className="flex justify-between">
//             <Button variant="danger" onClick={() => setDateFilterOpen(false)}>
//               Cancel
//             </Button>
//             <Button
//               onClick={() => {
//                 fetchData(currentPage, perPage, sortField, sortDirection);
//                 setDateFilterOpen(false);
//               }}
//             >
//               Apply
//             </Button>
//           </div>
//         </div>
//       </CenterModal>
//       {filterParams && (
//         <CenterModal
//           width={"20%"}
//           isOpen={filterOptions}
//           onClose={() => {
//             setFilterOptions(!filterOptions);
//           }}
//         >
//           <div className="bg-white p-4 border shadow-lg">
//             <div
//               className="flex justify-end cursor-pointer text-red-500"
//               onClick={() => setFilterOptions(false)}
//             >
//               x
//             </div>
//             <div className="w-full items-center">
//               {Array.isArray(filterParams) &&
//                 filterParams?.map((item) => (
//                   <div
//                     onClick={() => {
//                       setStatus(item.name);
//                       setFilterOptions(false);
//                     }}
//                     key={item._id}
//                     className="mb-4 p-2 border rounded-lg shadow-md transition duration-300 hover:bg-gray-100 cursor-pointer"
//                   >
//                     <div className="flex justify-between items-center">
//                       <div>
//                         <div className="text-xs font-semibold text-gray-600">
//                           {item.name}
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//             </div>
//           </div>
//         </CenterModal>
//       )}
//       <CustomizeTableModal
//         open={customiseTableModal}
//         onClose={setCustomizeTableModal}
//         dataId={dataId}
//         data={data}
//         filteredData={filteredData}
//         setFilteredData={setFilteredData}
//         setDataId={setDataId}
//         headers={headers}
//       />
//     </div>
//   );
// }

// export default ReusableDataTable;

"use client";
import axios from "axios";
import { saveAs } from "file-saver";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { DateRange } from "react-date-range";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import { FaWindowClose } from "react-icons/fa";
import { FiFilter, FiSearch } from "react-icons/fi";
import { HiDotsVertical } from "react-icons/hi";
import { IoIosClose } from "react-icons/io";
import Select from "react-select";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import * as XLSX from "xlsx";
const sketch = "/images/sketch.jpg";
import CenterModal from "../../modals/CenterModal";
import Button from "../buttonComponent/Button";
import InputField from "../input/InputField";
import Loader from "../Loader";
import CustomizeTableModal from "./CustomizeTableModal";

function ReusableDataTable({
  apiEndpoint,
  initialData,
  headers,
  sortedBy,
  btnText,
  btnTextClick,
  dataTransformer,
  onClickRow,
  filters,
  pagination,
  filterParams,
  userId,
  role,
  stickyHeader = false,
  maxHeight = "70vh",
}) {
  const [data, setData] = useState(initialData || []);
  const [dataId, setDataId] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [dataCheck, setDataCheck] = useState(null);
  const [downloadData, setDownloadData] = useState();
  const [loading, setLoading] = useState(false);
  const [sortField, setSortField] = useState(sortedBy?.field || "");
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(() => {
    if (typeof window !== "undefined") {
      const savedPage = localStorage.getItem(`${apiEndpoint}_currentPage`);
      return savedPage ? parseInt(savedPage) : 1;
    }
    return 1;
  });
  const [perPage, setPerPage] = useState(() => {
    if (typeof window !== "undefined") {
      const savedPerPage = localStorage.getItem(`${apiEndpoint}_perPage`);
      return savedPerPage ? parseInt(savedPerPage) : 10;
    }
    return 10;
  });
  const [sortDirection, setSortDirection] = useState(
    sortedBy?.direction || "asc"
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [paginationLinks, setPaginationLinks] = useState(null);

  const [logSearch, setLogSearch] = useState(false);
  const [dateFilterOpen, setDateFilterOpen] = useState(false);
  const [filterOptions, setFilterOptions] = useState(false);
  const [customiseOption, setCustomizeOption] = useState(false);
  const [customiseTableModal, setCustomizeTableModal] = useState(false);

  const [dateRange, setDateRange] = useState([
    {
      startDate: null,
      endDate: null,
      key: "selection",
    },
  ]);
  const [status, setStatus] = useState(" ");

  //Store pagination state in local storage
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem(
        `${apiEndpoint}_currentPage`,
        currentPage.toString()
      );
      localStorage.setItem(`${apiEndpoint}_perPage`, perPage.toString());
    }
  }, [currentPage, perPage, apiEndpoint]);

  // Clear pagination state when component unmounts
  useEffect(() => {
    return () => {
      if (
        typeof window !== "undefined" &&
        !window.location.pathname.includes(onClickRow)
      ) {
        localStorage.removeItem(`${apiEndpoint}_currentPage`);
        localStorage.removeItem(`${apiEndpoint}_perPage`);
      }
    };
  }, [apiEndpoint, onClickRow]);

  const toggleDateFilter = () => {
    setDateFilterOpen(!dateFilterOpen);
  };

  const handleDownload = () => {
    let x = `${apiEndpoint}?page=${1}&per_page=${downloadData}`;

    if (dateRange && dateRange.length > 0) {
      if (
        dateRange[0].startDate instanceof Date &&
        dateRange[0].endDate instanceof Date
      ) {
        // const startDate = dateRange[0].startDate.toISOString();
        // const endDate = dateRange[0].endDate.toISOString();

        // Adjust the time zone offset for the start date
        const startDate = new Date(dateRange[0].startDate);
        startDate.setDate(startDate.getDate());
        startDate.setMinutes(
          startDate.getMinutes() - startDate.getTimezoneOffset()
        );

        // Adjust the time zone offset for the end date
        const endDate = new Date(dateRange[0].endDate);
        endDate.setDate(endDate.getDate());
        endDate.setMinutes(endDate.getMinutes() - endDate.getTimezoneOffset());

        // apiUrl += `&startDate=${startDate}&endDate=${endDate}`;
        x += `&startDate=${startDate
          .toISOString()
          .slice(0, 10)}&endDate=${endDate.toISOString().slice(0, 10)}`;
      }
    }

    if (status != " ") {
      x += `&status=${status}`;
    }

    if (userId && role === "Loan Officer") {
      x += `&userId=${userId}`;
    }
    setLoading(true);

    axios
      .get(x, {
        headers: {
          Authorization: `Bearer ${user?.data?.token}`,
        },
      })
      .then((data) => {
        const allData =
          data?.data?.data?.expenses ||
          data?.data?.data?.results ||
          data?.data?.data?.investmentProducts ||
          data?.data?.data?.investorProfiles ||
          data?.data?.data?.investments ||
          data?.data?.data?.attendances ||
          data?.data?.data?.assets ||
          data?.data.results ||
          data?.data?.data ||
          data?.data;
        const nestedJsonData = allData;

        function flattenData(data, parentKey = "") {
          let flattened = {};
          for (const key in data) {
            const newKey = parentKey ? `${parentKey}.${key}` : key;
            if (typeof data[key] === "object") {
              const nestedFlattened = flattenData(data[key], newKey);
              flattened = { ...flattened, ...nestedFlattened };
            } else {
              flattened[newKey] = data[key];
            }
          }
          return flattened;
        }
        const flattenedData = nestedJsonData.map((item) => flattenData(item));

        const ws = XLSX.utils.json_to_sheet(flattenedData);

        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
        const excelBlob = XLSX.write(wb, {
          bookType: "xlsx",
          type: "array",
          mimeType:
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        });

        // Create a Blob object
        const blob = new Blob([excelBlob], {
          type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        });

        // Trigger the download
        saveAs(blob, "exported_data.xlsx");
        setLoading(false);
      })
      .catch((error) => {
        toast.error("An error occurred while fetching data for download.");
        setLoading(false);
      });
  };

  const router = useRouter();
  const options = [
    { value: 5, label: "5" },
    { value: 10, label: "10" },
    { value: 20, label: "20" },
    { value: 50, label: "50" },
    { value: 100, label: "100" },
  ];

  const customStyles = {
    control: (provided, state) => ({
      ...provided,
      minHeight: "30px",

      width: "100px",
      fontSize: "14px",
      borderColor: "#ffffff",
      boxShadow: state.isFocused ? "none" : provided.boxShadow,
      "&:hover": {
        borderColor: "#ffffff",
      },
    }),

    option: (provided, state) => ({
      ...provided,
      fontSize: "14px",
      cursor: "pointer",
      "&:hover": {
        backgroundColor: "#f5f5f5",
      },
    }),
  };

  let user;
  if (typeof window !== "undefined") {
    user = JSON.parse(localStorage.getItem("user"));
  }

  const fetchData = (page, perPage, fieldOverride, directionOverride) => {
    const apiSortField =
      fieldOverride !== undefined
        ? fieldOverride
        : (headers || []).find((h) => h.id === sortField)?.sortKey || sortField;
    const effectiveDirection =
      directionOverride !== undefined ? directionOverride : sortDirection;

    let apiUrl = `${apiEndpoint}?page=${page}&per_page=${perPage}`;
    if (apiSortField) {
      const prefix = effectiveDirection === "desc" ? "-" : "";
      apiUrl += `&sortedBy=${prefix}${apiSortField}`;
    }
    if (searchTerm) {
      apiUrl += `&search=${searchTerm}`;
      if (role === "Pending") {
        apiUrl += `&status=${"Pending"}`;
      }

      if (role === "Overdue") {
        apiUrl += `&status=${"Overdue"}`;
      }

      if (role === "In Progress") {
        apiUrl += `&status=${"In Progress"}`;
      }

      if (userId && role === "Loan Officer") {
        apiUrl += `&userId=${userId}`;
      }

      if (role === "pendingTask") {
        apiUrl += `&status=${"Pending"}`;
      }

      if (role === "completedTask") {
        apiUrl += `&status=${"Done"}`;
      }

      if (role === "unpaid-repayment") {
        apiUrl += `&status=${"Unpaid"}`;
      }

      if (role === "Fully Paid") {
        apiUrl += `&status=${"Fully Paid"}`;
      }
      axios
        .get(apiUrl, {
          headers: {
            Authorization: `Bearer ${user?.data?.token}`,
          },
        })
        .then((data) => {
          setDataCheck(data);
          if (typeof dataTransformer === "function") {
            const transformedData = dataTransformer(
              data?.data?.loanRestructureRequests ||
                data?.data?.data?.repayments ||
                data?.data?.results ||
                data?.data?.expenses ||
                data?.data?.assets ||
                data?.data?.data?.LoanApplicationAggregateData ||
                data?.data?.data ||
                data?.results ||
                data?.data?.data?.loanOfficers ||
                data?.data?.loanOfficers ||
                data?.data
            );
            setData(transformedData);
            console.log("Transformed data:", transformedData);
            setPaginationLinks(data?.data.links);

            setDownloadData(
              data?.data?.links?.totalDocuments ||
                data?.data?.data?.links?.totalDocuments
            );
            setLoading(false);
          } else {
            setData(
              data?.data?.loanRestructureRequests ||
                data?.data?.data?.repayments ||
                data?.data?.results ||
                data?.data?.expenses ||
                data?.data?.data?.LoanApplicationAggregateData ||
                data?.data?.data ||
                data?.results ||
                data?.data
            );

            setDownloadData(
              data?.data?.links?.totalDocuments ||
                data?.data?.data?.links?.totalDocuments
            );
            setPaginationLinks(data?.data?.links);
            setLoading(false);
          }
        })
        .catch(() => {});
    } else {
      setIsLoading(true);
      if (dateRange && dateRange.length > 0) {
        if (
          dateRange[0].startDate instanceof Date &&
          dateRange[0].endDate instanceof Date
        ) {
          // const startDate = dateRange[0].startDate.toISOString();
          // const endDate = dateRange[0].endDate.toISOString();

          // Adjust the time zone offset for the start date
          const startDate = new Date(dateRange[0].startDate);
          startDate.setDate(startDate.getDate());
          startDate.setMinutes(
            startDate.getMinutes() - startDate.getTimezoneOffset()
          );

          // Adjust the time zone offset for the end date
          const endDate = new Date(dateRange[0].endDate);
          endDate.setDate(endDate.getDate());
          endDate.setMinutes(
            endDate.getMinutes() - endDate.getTimezoneOffset()
          );

          // apiUrl += `&startDate=${startDate}&endDate=${endDate}`;
          apiUrl += `&startDate=${startDate
            .toISOString()
            .slice(0, 10)}&endDate=${
            endDate.toISOString().slice(0, 10) + "T23:59:59"
          }`;
        }
      }
      if (role === "Pending") {
        apiUrl += `&status=${"Pending"}`;
      }
      if (role === "Overdue") {
        apiUrl += `&status=${"Overdue"}`;
      }

      if (role === "In Progress") {
        apiUrl += `&status=${"In Progress"}`;
      }

      if (userId && role === "Loan Officer") {
        apiUrl += `&userId=${userId}`;
      }

      if (role === "pendingTask") {
        apiUrl += `&status=${"Pending"}`;
      }

      if (role === "completedTask") {
        apiUrl += `&status=${"Done"}`;
      }

      if (role === "collectorsReport") {
        apiUrl += `&roleId=${"65a4321a975ea01d1aefa9a6"}`;
      }

      if (status != " ") {
        apiUrl += `&status=${status}`;
      }

      if (role === "unpaid-repayment") {
        apiUrl += `&status=${"Unpaid"}`;
      }

      if (role === "Fully Paid") {
        apiUrl += `&status=${"Fully Paid"}`;
      }

      if (role === "Fully paid") {
        apiUrl += `&status=${"Fully paid"}`;
      }
      axios
        .get(apiUrl, {
          headers: {
            Authorization: `Bearer ${user?.data?.token}`,
          },
        })
        .then((data) => {
          setDataCheck(data);
          if (typeof dataTransformer === "function") {
            const transformedData = dataTransformer(
              data?.data?.loanRestructureRequests ||
                data?.data?.data?.repayments ||
                data?.data?.data?.LoanApplicationAggregateData ||
                data?.data?.results ||
                data?.data?.data ||
                data?.data?.expenses ||
                data?.data?.data?.attendances ||
                data?.results ||
                data?.data?.data?.results ||
                data?.data?.data?.data?.results ||
                data?.data?.data?.loanOfficers ||
                data?.data?.loanOfficers ||
                data?.data
            );

            setData(transformedData);
            console.log("Transformed data:", transformedData);

            setPaginationLinks(
              data?.data?.links ||
                data?.data?.data?.links ||
                data?.data?.data?.data?.links
            );

            setDownloadData(
              data?.data?.links?.totalDocuments ||
                data?.data?.data?.links?.totalDocuments
            );
            setLoading(false);
          } else {
            setData(
              data?.data?.loanRestructureRequests ||
                data?.data?.data?.repayments ||
                data?.data?.results ||
                data?.data?.data ||
                data?.data?.expenses ||
                data?.results ||
                data?.data?.data?.results ||
                data?.data?.data?.data?.results ||
                data?.data
            );
            setPaginationLinks(
              data?.data?.links ||
                data?.data?.data?.links ||
                data?.data?.data?.data?.links
            );

            setDownloadData(
              data?.data?.links?.totalDocuments ||
                data?.data?.data?.links?.totalDocuments
            );
            setLoading(false);
          }
          setLoading(false);
          setIsLoading(false);
        })
        .catch(() => {
          setTimeout(() => {
            setIsLoading(false);
            setLoading(false);
          }, 2000);
        });
    }
  };

  const clearFilter = () => {
    setStatus(" ");
    fetchData(currentPage, perPage);
  };

  const clearDateFilter = () => {
    setDateRange([
      {
        startDate: null,
        endDate: null,
        key: "selection",
      },
    ]);
    window.location.reload();
  };

  const handlePageChange = (page, perPage) => {
    setCurrentPage(page);
    fetchData(page, perPage);
  };

  const handleSelectChange = (selectedOption) => {
    setPerPage(selectedOption.value);
    handlePageChange(1, selectedOption.value);
  };

  const handleSort = (header) => {
    const headerId = typeof header === "string" ? header : header.id;
    const apiField =
      typeof header === "object" && header.sortKey
        ? header.sortKey
        : headerId;
    const newSortDirection =
      headerId === sortField && sortDirection === "asc" ? "desc" : "asc";
    setSortField(headerId);
    setSortDirection(newSortDirection);
    fetchData(currentPage, perPage, apiField, newSortDirection);
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleClearFilters = () => {
    setStatus("");
    fetchData(currentPage, perPage);
  };

  useEffect(() => {
    // Don't pass sort overrides: fetchData resolves apiSortField from sortField + headers (e.g. sortKey "loanId")
    fetchData(currentPage, perPage);
  }, [
    apiEndpoint,
    currentPage,
    perPage,
    sortField,
    sortDirection,
    searchTerm,
    status,
  ]);

  const getPageNumbers = () => {
    if (!paginationLinks || !paginationLinks.last) return [];

    const lastLink = paginationLinks.last;
    const pageMatch = lastLink.match(/[?&]page=([^&]+)/);

    if (!pageMatch) return [];

    const totalPages = parseInt(pageMatch[1], 10);
    const pageNumbers = [];

    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 5; i++) {
          pageNumbers.push(i);
        }
      } else if (currentPage >= totalPages - 2) {
        for (let i = totalPages - 4; i <= totalPages; i++) {
          pageNumbers.push(i);
        }
      } else {
        for (let i = currentPage - 2; i <= currentPage + 2; i++) {
          pageNumbers.push(i);
        }
      }
    }

    return pageNumbers;
  };

  const handleLogSearch = (state) => {
    state === "open" ? setLogSearch(true) : setLogSearch(false);
  };

  useEffect(() => {
    if (data?.length > 0) {
      setDataId(Object.keys(data[0]));
      // const newData = data.map((item) => ({ ...item }));
      setFilteredData(data.map((item) => ({ ...item })));
    }
  }, [data]);

  return (
    <div className="relative w-full mx-auto text-xs font-semibold md:text-sm overflow-x-hidden">
      <ToastContainer />
      <div className="">
        {filters && (
          <div className="px-4 pt-4 flex flex-col md:flex-row justify-between md:items-center">
            <div className="flex gap-2 items-center justify-between w-fit">
              <div className="text-xs font-semibold flex border border-1 items-center mb-4 h-3">
                <Select
                  className="text-xs"
                  styles={customStyles}
                  options={options}
                  value={{ value: perPage, label: perPage }}
                  onChange={handleSelectChange}
                  isSearchable={false}
                />
              </div>
              <div className="flex gap-3 items-center">
                <button
                  onClick={toggleDateFilter}
                  className="text-xs font-semibold flex gap-2 items-center border border-swGray bg-white py-1.5 px-3 mb-4 rounded-lg hover:bg-swBlue hover:text-white"
                >
                  <FiFilter size={15} />
                  <p>Filter By Date</p>
                </button>
              </div>
              {filterParams && (
                <div className="flex gap-3 items-center">
                  <button
                    onClick={() => {
                      setFilterOptions(true);
                    }}
                    className="text-xs font-semibold flex gap-2 items-center border border-swGray bg-white py-1.5 px-3 mb-4 rounded-lg hover:bg-swBlue hover:text-white"
                  >
                    <p>Filter Status</p>
                  </button>
                </div>
              )}

              {status != " " ? (
                <div className="flex gap-3 items-center">
                  {" "}
                  <div className="text-xs font-semibold flex gap-3 items-center">
                    <p className=" flex gap-2 items-center border border-swGray bg-white py-1.5 px-3 mb-4 rounded-lg">
                      Status : {status}{" "}
                      <span>
                        {" "}
                        <FaWindowClose
                          color="red"
                          size={15}
                          cursor={"pointer"}
                          onClick={clearFilter}
                        />
                      </span>
                    </p>
                  </div>
                </div>
              ) : null}
              {dateRange && dateRange[0].startDate != null ? (
                <div className="flex gap-3 items-center">
                  {" "}
                  <div className="flex gap-3 items-center">
                    <p className="text-xs font-semibold flex gap-2 items-center border border-swGray bg-white py-1.5 px-3 mb-4 rounded-lg">
                      Date Range :{" "}
                      {dateRange[0]?.startDate.toISOString().slice(0, 10)} to{" "}
                      {dateRange[0]?.endDate.toISOString().slice(0, 10)}{" "}
                      <span>
                        {" "}
                        <FaWindowClose
                          color="red"
                          size={15}
                          cursor={"pointer"}
                          onClick={clearDateFilter}
                        />
                      </span>
                    </p>{" "}
                  </div>
                </div>
              ) : null}
            </div>

            <div className="mb-4 flex flex-col gap-2 sm:gap-0 xs:flex-row items-center justify-between w-ful">
              <div className="flex justify-center items-center gap-2 w-full">
                <InputField
                  startIcon={<FiSearch size={20} />}
                  endIcon={
                    <IoIosClose
                      size={20}
                      className="cursor-pointer"
                      onClick={() => {
                        setSearchTerm("");
                        handleLogSearch("close");
                      }}
                    />
                  }
                  placeholder={"Search..."}
                  css={`
                    ${logSearch
                      ? "translate-x-[3rem] opacity-1 z-10"
                      : "translate-x-[17rem] -z-10 opacity-0"} transition-all ease-in-out
                  `}
                  borderColor="bg-gray-200 "
                  value={searchTerm}
                  onChange={handleSearchChange}
                />

                <div
                  className={`${
                    logSearch ? "opacity-0" : "opacity-1"
                  } bg-white w-fit p-2 rounded-md cursor-pointer border-2 border-transparent hover:border-gray-200 transition-all ease-in-out`}
                >
                  <FiSearch
                    size={20}
                    onClick={() => {
                      handleLogSearch("open");
                    }}
                  />
                </div>

                {/* <div className="bg-white w-fit p-2 rounded-md border-2 border-transparent hover:border-gray-200 cursor-pointer">
                  <BsThreeDotsVertical size={20} />
                </div> */}
              </div>
              <div className="flex">
                {btnText ? (
                  <div>
                    <Button
                      className="bg-swBlue text-white md:p-[0.37rem] rounded-md ml-2 whitespace-nowrap"
                      onClick={btnTextClick}
                    >
                      {btnText}
                    </Button>
                  </div>
                ) : null}
                <Button
                  disabled={loading ? true : false}
                  className="bg-swBlue text-white md:p-[0.37rem] rounded-md ml-2 whitespace-nowrap"
                  onClick={handleDownload}
                >
                  <div className="flex gap-1 items-center p-1">
                    <p className=""> {loading ? "Exporting" : "Export"}</p>
                  </div>
                </Button>
              </div>
              <div
                className="ml-2 p-1 rounded-lg cursor-pointer hover:bg-gray-50 relative"
                onClick={() => setCustomizeOption(!customiseOption)}
              >
                <HiDotsVertical size={20} />
                {customiseOption && (
                  <div className="absolute p-2 rounded-lg bg-white top-full right-0 mt-2 shadow-md w-52">
                    <p
                      className="p-2 hover:bg-gray-50"
                      onClick={() => setCustomizeTableModal(true)}
                    >
                      Customize table
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
        {data?.length > 0 && loading == false ? (
          <div
            className="overflow-auto rounded-xl"
            style={stickyHeader ? { maxHeight } : undefined}
          >
            <table className="w-full border-separate border-spacing-0 bg-white">
              <thead>
                <tr>
                  {headers
                    .filter((item) => dataId.includes(item.id))
                    .map((header) => (
                      <th
                        key={header.id}
                        className={`whitespace-nowrap border-b border-gray-200 bg-gray-50 px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-swGray cursor-pointer select-none ${
                          stickyHeader ? "sticky top-0 z-10" : ""
                        }`}
                        onClick={() => handleSort(header)}
                        aria-label={`Sort by ${header.label}`}
                        aria-sort={
                          header.id === sortField
                            ? sortDirection === "asc"
                              ? "ascending"
                              : "descending"
                            : "none"
                        }
                      >
                        {header.label}
                        {header.id === sortField && (
                          <span className="ml-1 text-[10px] text-swGrey200">
                            {sortDirection === "asc" ? "↑" : "↓"}
                          </span>
                        )}
                      </th>
                    ))}
                </tr>
              </thead>
              <tbody>
                {filteredData.map((item) => (
                  <tr
                    onClick={() => {
                      if (onClickRow) {
                        setIsLoading(true);
                        router.push(`${onClickRow}/${item.id || item._id}`);
                        item?.taskId
                          ? localStorage.setItem("taskId", item?.taskId)
                          : null;
                      }
                    }}
                    key={item._id}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        if (onClickRow) {
                          setIsLoading(true);
                          router.push(`${onClickRow}/${item.id || item._id}`);
                        }
                      }
                    }}
                    className="cursor-pointer transition-colors hover:bg-swLightGray/60 odd:bg-white even:bg-gray-50/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-swBlue/25"
                  >
                    {headers
                      .filter((h) => dataId.includes(h.id))
                      .map((header) => (
                        <td
                          key={header.id}
                          className="whitespace-nowrap border-b border-gray-100 px-4 py-4 text-xs font-semibold text-swGrey500"
                        >
                          {item[header.id]}
                        </td>
                      ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : data?.length == 0 && !isLoading ? (
          <div className="min-h-[280px] flex items-center justify-center">
            <div className="w-full max-w-[520px] rounded-xl border border-gray-100/90 bg-white p-8">
              <div className="flex flex-col items-center">
                <Image src={sketch} alt="company logo" width={200} height={150} />
                <p className="mt-3 text-center text-sm font-semibold text-swGrey500">
                  No results found
                </p>
                <p className="mt-1 text-center text-xs text-swGrey200">
                  Try adjusting filters or refresh the list.
                </p>
              </div>
            </div>
          </div>
        ) : null}

        {pagination && data?.length > 0 && (
          <div className="mt-4 flex items-center justify-between">
            <button
              onClick={() => handlePageChange(currentPage - 1, perPage)}
              disabled={
                !paginationLinks || !paginationLinks.prev || currentPage === 1
              }
              className="mr-2 rounded-xl border border-gray-200 bg-white px-3 py-1.5 text-swGrey400 transition hover:bg-swLightGray/40 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Previous
            </button>
            <div>
              {getPageNumbers().map((pageNumber) => (
                <button
                  key={pageNumber}
                  onClick={() => handlePageChange(pageNumber, perPage)}
                  className={`rounded-xl border px-3 py-1.5 text-sm transition ${
                    currentPage === pageNumber
                      ? "border-swBlue bg-swBlue text-white"
                      : "border-gray-200 bg-white text-swGrey400 hover:bg-swLightGray/40"
                  }`}
                >
                  {pageNumber}
                </button>
              ))}
            </div>
            <button
              onClick={() => handlePageChange(currentPage + 1, perPage)}
              disabled={!paginationLinks || !paginationLinks.next}
              className="ml-2 rounded-xl border border-gray-200 bg-white px-3 py-1.5 text-swGrey400 transition hover:bg-swLightGray/40 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </div>

      <Loader isOpen={isLoading} />
      <CenterModal
        width={"fit-content"}
        isOpen={dateFilterOpen}
        onClose={() => {
          setDateFilterOpen(!dateFilterOpen);
        }}
      >
        <div className="bg-white p-4 border shadow-lg">
          <div className="text-swBlue text-sm font-semibold pb-4">
            Filter By Date
          </div>
          <div className="w-full items-center">
            <DateRange
              startDatePlaceholder="From"
              endDatePlaceholder="To"
              editableDateInputs={true}
              onChange={(item) => {
                const adjustedItem = {
                  ...item.selection,
                  startDate: new Date(
                    Date.UTC(
                      item.selection.startDate.getFullYear(),
                      item.selection.startDate.getMonth(),
                      item.selection.startDate.getDate()
                    )
                  ),
                  endDate: new Date(
                    Date.UTC(
                      item.selection.endDate.getFullYear(),
                      item.selection.endDate.getMonth(),
                      item.selection.endDate.getDate()
                    )
                  ),
                };
                setDateRange([adjustedItem]);
              }}
              moveRangeOnFirstSelection={false}
              ranges={dateRange}
            />
          </div>
          <div className="flex justify-between">
            <Button variant="danger" onClick={() => setDateFilterOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                fetchData(currentPage, perPage);
                setDateFilterOpen(false);
              }}
            >
              Apply
            </Button>
          </div>
        </div>
      </CenterModal>
      {filterParams && (
        <CenterModal
          width={"20%"}
          isOpen={filterOptions}
          onClose={() => {
            setFilterOptions(!filterOptions);
          }}
        >
          <div className="bg-white p-4 border shadow-lg">
            <div
              className="flex justify-end cursor-pointer text-red-500"
              onClick={() => setFilterOptions(false)}
            >
              x
            </div>
            <div className="w-full items-center">
              {Array.isArray(filterParams) &&
                filterParams?.map((item) => (
                  <div
                    onClick={() => {
                      setStatus(item.name);
                      setFilterOptions(false);
                    }}
                    key={item._id}
                    className="mb-4 p-2 border rounded-lg shadow-md transition duration-300 hover:bg-gray-100 cursor-pointer"
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="text-xs font-semibold text-gray-600">
                          {item.name}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </CenterModal>
      )}
      <CustomizeTableModal
        open={customiseTableModal}
        onClose={setCustomizeTableModal}
        dataId={dataId}
        data={data}
        filteredData={filteredData}
        setFilteredData={setFilteredData}
        setDataId={setDataId}
        headers={headers}
      />
    </div>
  );
}

export default ReusableDataTable;