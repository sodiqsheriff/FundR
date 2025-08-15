// app/(dashboard)/accounts/page.tsx
"use client";
import { useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/store';
import { FiPlus, FiDownload, FiFilter } from 'react-icons/fi';
import Image from 'next/image';
import { fetchAccounts } from '@/redux/accountSlice';

export default function AccountsPage() {
  const dispatch = useAppDispatch();
  const { accounts,  error } = useAppSelector((state) => state.accounts);
  const [filter, setFilter] = useState<'All' | 'Active' | 'Inactive'>('All');

  useEffect(() => {
    dispatch(fetchAccounts());
  }, [dispatch]);

  const filteredAccounts = accounts.filter(account => 
    filter === 'All' || account.status === filter
  );

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

//   if (loading) return <div className="flex justify-center items-center h-64">Loading accounts...</div>;
  if (error) return <div className="text-red-500 p-4">Error: {error}</div>;

  return (
    <div className="space-y-6 px-4" >
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#2E2E2E]">Accounts</h1>
          <p className="text-[#71717A]">Manage your financial accounts</p>
        </div>
        
        <div className="flex gap-3 w-full md:w-auto">
          <button className="flex items-center gap-2 bg-white border border-[#D0D5DD] rounded-lg px-4 py-2 text-sm font-medium text-[#344054] hover:bg-gray-50">
            <FiDownload className="text-[#667085]" />
            Export
          </button>
          <button className="flex items-center gap-2 bg-[#0C63E7] rounded-lg px-4 py-2 text-sm font-medium text-white hover:bg-[#0A56CB]">
            <FiPlus />
            Add Account
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-[#71717A]">Status:</span>
          <div className="flex gap-1">
            {['All', 'Active', 'Inactive'].map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status as 'All' | 'Active' | 'Inactive')}
                className={`px-3 py-1 text-sm rounded-md ${
                  filter === status
                    ? 'bg-[#F0F9FF] text-[#0C63E7] font-medium'
                    : 'text-[#71717A] hover:bg-gray-100'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
        
        <div className="relative">
          <button className="flex items-center gap-2 bg-white border border-[#D0D5DD] rounded-lg px-4 py-2 text-sm font-medium text-[#344054] hover:bg-gray-50">
            <FiFilter className="text-[#667085]" />
            More Filters
          </button>
        </div>
      </div>

      {/* Accounts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAccounts.map((account) => (
          <div key={account.id} className="bg-white rounded-xl border border-[#EDEDF2] p-6 hover:shadow-sm transition-shadow">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-semibold text-[#2E2E2E]">{account.name}</h3>
                <p className="text-sm text-[#71717A]">{account.type}</p>
              </div>
              <span className={`px-2 py-1 text-xs rounded-full ${
                account.status === 'Active' 
                  ? 'bg-[#ECFDF3] text-[#10B981]' 
                  : 'bg-[#FEF2F2] text-[#EF4444]'
              }`}>
                {account.status}
              </span>
            </div>
            
            <div className="mt-6 space-y-3">
              <div>
                <p className="text-sm text-[#71717A]">Balance</p>
                <p className="text-2xl font-bold text-[#2E2E2E]">
                  {formatCurrency(account.balance)}
                </p>
              </div>
              
              <div className="flex justify-between text-sm">
                <div>
                  <p className="text-[#71717A]">Account Number</p>
                  <p className="text-[#2E2E2E]">{account.accountNumber}</p>
                </div>
                <div>
                  <p className="text-[#71717A]">Currency</p>
                  <p className="text-[#2E2E2E]">{account.currency}</p>
                </div>
              </div>
            </div>
            
            <div className="mt-6 pt-4 border-t border-[#EDEDF2] flex justify-end gap-2">
              <button className="text-sm text-[#0C63E7] hover:underline">Details</button>
              <button className="text-sm text-[#0C63E7] hover:underline">Transfer</button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredAccounts.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12">
          <Image 
            src="/empty-accounts.svg" 
            alt="No accounts" 
            width={200} 
            height={200} 
            className="mb-4"
          />
          <h3 className="text-lg font-medium text-[#2E2E2E] mb-2">No accounts found</h3>
          <p className="text-[#71717A] mb-4">Try adjusting your filters or add a new account</p>
          <button className="flex items-center gap-2 bg-[#0C63E7] rounded-lg px-4 py-2 text-sm font-medium text-white hover:bg-[#0A56CB]">
            <FiPlus />
            Add Account
          </button>
        </div>
      )}
    </div>
  );
}