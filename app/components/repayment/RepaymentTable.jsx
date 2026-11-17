"use client";
import { useState } from "react";
import ReusableDataTable from "../shared/tables/ReusableDataTable";
import { formatDate } from "@/helpers";
const RepaymentTable = () => {
  const [currentPage, setCurrentPage] = useState("all-repayment");

  const header = [
    { id: "loanId", label: "Loan ID" },
    { id: "dueDate", label: "Due Date" },
    { id: "repaymentNumber", label: "Loan Repayment No" },
    { id: "amountDue", label: "Due Amount" },
    { id: "amountPaid", label: "Amount Paid" },
    { id: "balanceToPay", label: "Balance To Pay" },
    { id: "status", label: "Status" },
  ];

  const customDataTransformer = (apiData) => {
    return apiData?.map((item) => ({
      id: item._id,
      loanId: (
        <div className="text-md font-[500] text-gray-700">
          {item?.loanApplication?.loanId}
        </div>
      ),
      repaymentNumber: (
        <div className="text-md font-[500] text-gray-700">
          {item?.repaymentNumber}
        </div>
      ),
      dueDate: (
        <div className="text-md font-[500] text-gray-700">
          {formatDate(item.dueDate?.slice(0, 10))}
        </div>
      ),
      amountDue: (
        <div className="text-md font-[500] text-gray-700">
          ₦ {item?.amountDue.toLocaleString() || 0}
        </div>
      ),
      amountPaid: (
        <div className="text-md font-[500] text-gray-700">
          ₦ {item?.amountPaid?.toLocaleString() || 0}
        </div>
      ),
      balanceToPay: (
        <div className="text-md font-[500] text-gray-700">
          ₦ {item?.balanceToPay?.toLocaleString() || 0}
        </div>
      ),
      status: (
        <button
          className={`${
            item.status === "Unpaid"
              ? "bg-[#E7F1FE] text-swBlue text-xs font-normal px-2 py-1 rounded-full"
              : "bg-[#F8A9A3] text-white"
          } px-2 py-1 rounded-full`}
        >
          {item.status}
        </button>
      ),
    }));
  };

  return (
    <main>
      <div className="flex text-xs sm:text-base">
        <p
          className={`border-b-2 px-6 py-2 cursor-pointer ${
            currentPage === "all-repayment"
              ? "text-swBlue border-swBlue font-medium"
              : "border-transparent"
          } `}
          onClick={() => setCurrentPage("all-repayment")}
        >
          All repayment
        </p>
        <p
          className={` border-b-2  px-6 py-2 cursor-pointer ${
            currentPage === "overdue-repayment"
              ? "text-swBlue border-b-swBlue font-medium"
              : "border-transparent"
          }`}
          onClick={() => setCurrentPage("overdue-repayment")}
        >
          Overdue repayment
        </p>
      </div>

      <div className="w-full">
        <ReusableDataTable
          filterParams={[
            { name: "Unpaid" },
            { name: "Fully paid" },
            { name: "Overdue" },
          ]}
          // filterParams={}
          headers={header}
          dataTransformer={customDataTransformer}
          initialData={[]}
          apiEndpoint={`${process.env.NEXT_PUBLIC_API_URL}/api/repayment`}
          btnTextClick={() => {
            router.push("/create-borrower");
          }}
          filters={true}
          pagination={true}
        />
      </div>
    </main>
  );
};

export default RepaymentTable;
