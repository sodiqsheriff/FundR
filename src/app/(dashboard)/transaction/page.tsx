"use client";
import { FiCalendar, FiChevronDown } from "react-icons/fi";
import { useState, useEffect } from "react";
import ReusableTable from "../../_component/ui/reusableTable";
import Image from "next/image";
import { useAppDispatch, useAppSelector } from "@/app/store";
import { fetchTransactions } from "@/redux/transactionSlice";

export default function TransactionPage() {
  const dispatch = useAppDispatch();
  const { data: transactions,  error } = useAppSelector((state) => state.transactions);
  
  const [selectedAccount, setSelectedAccount] = useState("All Accounts");
  const [showAccountDropdown, setShowAccountDropdown] = useState(false);
  const [dateRange, setDateRange] = useState("June 6, 2023 - June 15, 2023");
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [startDate, setStartDate] = useState("2023-06-06");
  const [endDate, setEndDate] = useState("2023-06-15");

  useEffect(() => {
    dispatch(fetchTransactions());
  }, [dispatch]);

  const accounts = [
    "All Accounts",
    "Business Account",
    "Personal Account",
    "Savings Account",
    "Investment Account",
  ];

  const handleDateApply = () => {
    const formattedStart = new Date(startDate).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
    const formattedEnd = new Date(endDate).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
    setDateRange(`${formattedStart} - ${formattedEnd}`);
    setShowDatePicker(false);
  };

  // if (loading) return <div className="flex justify-center items-center h-64">Loading transactions...</div>;
  if (error) return <div className="text-red-500 p-4">Error: {error}</div>;

  return (
    <div className="space-y-6 ">
      <div className="border-b-2 border-[#EDEDF2]">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between px-4 pb-3 md:px-8 gap-4">
          {/* First row for mobile - Account dropdown and Export button */}
          <div className="flex flex-row justify-between items-center w-full md:w-auto md:flex-1">
            {/* Account Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowAccountDropdown(!showAccountDropdown)}
                className="flex items-center gap-2 bg-white rounded-md border border-[#DADAE7] px-4 py-2 text-md font-medium text-[#2E2E2E] hover:bg-gray-50"
              >
                {selectedAccount}
                <FiChevronDown className="text-[#2E2E2E]" size={18} />
              </button>
              
              {showAccountDropdown && (
                <div className="absolute left-0 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 z-10">
                  <div className="py-1">
                    {accounts.map((account) => (
                      <button
                        key={account}
                        onClick={() => {
                          setSelectedAccount(account);
                          setShowAccountDropdown(false);
                        }}
                        className={`block w-full text-left px-4 py-2 text-sm ${
                          selectedAccount === account
                            ? "bg-blue-50 text-blue-600"
                            : "text-gray-700 hover:bg-gray-100"
                        }`}
                      >
                        {account}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            {/* Export Button - shown on mobile in first row */}
            <button 
              onClick={() => {
                console.log(`Exporting data for ${selectedAccount} from ${dateRange}`);
              }}
              className="flex md:hidden items-center gap-2 bg-white border border-[#D0D5DD] rounded-lg px-4 py-2 text-sm font-medium text-[#344054] hover:bg-gray-50"
            >
              <Image src="/icon/export.svg" alt="export icon" width={20} height={20} />
              Export
            </button>
          </div>
          
          {/* Second row for mobile - Date range selector */}
          <div className="flex flex-col w-full md:w-auto md:flex-row md:items-center gap-3">
            <span className="text-md text-[#71717A] font-medium">Select Date Range:</span>
            
            {/* Date Range Selector */}
            <div className="relative">
              <button
                onClick={() => setShowDatePicker(!showDatePicker)}
                className="flex items-center justify-center gap-2 bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 w-full md:w-auto"
              >
                <FiCalendar className="text-gray-500" />
                {dateRange}
              </button>
              
              {showDatePicker && (
                <div className="absolute right-0 mt-2 p-4 bg-white rounded-lg shadow-lg border border-gray-200 z-10 w-72">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-medium text-gray-800">Select Date Range</h3>
                    <button 
                      onClick={() => setShowDatePicker(false)}
                      className="text-gray-500 hover:text-gray-700"
                    >
                      ×
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">From</label>
                      <input
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded-md text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">To</label>
                      <input
                        type="date"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded-md text-sm"
                      />
                    </div>
                  </div>
                  <div className="mt-4 flex justify-end gap-2">
                    <button
                      onClick={() => setShowDatePicker(false)}
                      className="px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-100 rounded-md"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleDateApply}
                      className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700"
                    >
                      Apply
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Export Button - hidden on mobile, shown on md+ screens */}
            <button 
              onClick={() => {
                console.log(`Exporting data for ${selectedAccount} from ${dateRange}`);
              }}
              className="hidden md:flex items-center gap-2 bg-white border border-[#D0D5DD] rounded-lg px-4 py-2 text-sm font-medium text-[#344054] hover:bg-gray-50"
            >
              <Image src="/icon/export.svg" alt="export icon" width={20} height={20} />
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Transaction Table */}
      <div className="bg-white rounded-lg m-4 p-4">
        {transactions.length > 0 ? (
          <ReusableTable data={transactions} />
        ) : (
          <div className="text-center py-8 text-gray-500">
            No transactions found for the selected criteria
          </div>
        )}
      </div>
    </div>
  );
}