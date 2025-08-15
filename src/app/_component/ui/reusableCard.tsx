"use client";
import Image from 'next/image';
import React from 'react';
import { toast, Toaster } from 'sonner';

interface ReusableCardProps {
  heading: string;
  subheading: string;
  accountName: string; // New prop for account name
  accountNumber: string;
  className?: string;
  showCopyButton?: boolean; // Optional prop to toggle copy button
}

export const ReusableCard = ({
  heading,
  subheading,
  accountName,
  accountNumber,
  className = '',
  showCopyButton = true,
}: ReusableCardProps) => {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(accountNumber)
      .then(() => {
        toast.success('Account number copied!');
      })
      .catch(() => {
        toast.error('Failed to copy account number');
      });
  };

  return (
    <div className={`bg-white rounded-lg p-4 max-w-[20.3em] lg:max-h-[10.1em] border border-[#EDEDF2]  hover:shadow-sm transition-shadow ${className}`}>
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-[#8F8E8E] uppercase tracking-wider">
          {heading}
        </h3>
        <p className="text-lg font-medium text-[#2E2E2E] mt-1">
          {accountName} {/* Display account name */}
        </p>
        <p className="text-sm text-[#71717A] mt-1">{subheading}</p>
      </div>
      
      <div className="flex items-center justify-between mt-4">
        <div>
          <p className="text-xs text-[#71717A]">Account Number</p>
          <p className="font-bold text-black text-xl tracking-wider">
            {accountNumber}
          </p>
        </div>
        
        {showCopyButton && (
          <button
            onClick={copyToClipboard}
            className="flex items-center cursor-pointer gap-2 px-3 py-2 text-xs font-medium text-[#9F56D4] bg-[#9F56D41A] rounded-lg hover:bg-[#9F56D433] transition-colors"
            aria-label="Copy account number"
          >
            <Image 
              src="/icon/copy.svg" 
              alt="Copy" 
              width={14} 
              height={14} 
              className="filter-purple"
            />
            Copy
          </button>
        )}
      </div>
      
      <Toaster position="top-center" richColors />
    </div>
  );
};