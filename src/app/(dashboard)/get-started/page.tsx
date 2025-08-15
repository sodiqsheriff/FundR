// app/getStarted/page.tsx
"use client";
import { FiArrowRight, FiCheckCircle, FiHelpCircle, FiFileText, FiMail } from "react-icons/fi";
import { ReusableCard } from "@/app/_component/ui/reusableCard";
import { useAppDispatch, useAppSelector } from "@/app/store";
import { useEffect } from "react";
import { getSteps } from "@/app/features/steps/stepslice";
// import { RootState } from "@/app/store";

interface Step {
  title: string;
  description: string;
  completed: boolean;
  action: string;
}

export default function GetStartedPage() {
 const dispatch = useAppDispatch();
   const { steps, error, progress } = useAppSelector((state) => state.steps);


  useEffect(() => {
    dispatch(getSteps());
  }, [dispatch]);

//   if (loading) return <div className="max-w-[65.4em] mx-auto pt-2">Loading...</div>;
  if (error) return <div className="max-w-[65.4em] mx-auto pt-2">Error: {error}</div>;

  const completedSteps = steps.filter((step: { completed: boolean; }) => step.completed).length;
  const totalSteps = steps.length;

  return (
    <div className="max-w-[65.4em] mx-auto pt-2">
      <ReusableCard
        heading="Get Started with Fundr"
        subheading="Complete these steps to start fundraising"
        accountNumber={"7041208889"}
        accountName="Tobiloba"
      />

      {/* Progress Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mt-8 mb-6">
        <div>
          <h2 className="text-xl font-bold text-[#2E2E2E]">
            Your Fundraising Journey
          </h2>
          <p className="text-[#71717A] mt-1 text-sm">
            {completedSteps} of {totalSteps} steps completed
          </p>
        </div>
        <div className="bg-[#F0F9FF] px-4 py-2 rounded-lg">
          <span className="text-sm font-medium text-[#0C63E7]">
            {progress}% Complete
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="w-full bg-[#EDEDF2] rounded-full h-2">
          <div
            className="bg-[#0C63E7] h-2 rounded-full"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Steps */}
      <div className="space-y-4">
        {steps.map((step: Step, index: number) => (
          <div
            key={index}
            className={`flex items-start gap-4 p-4 rounded-lg border ${
              step.completed
                ? "border-[#D1FAE5] bg-[#ECFDF3]"
                : "border-[#EDEDF2] bg-white"
            }`}
          >
            <div
              className={`flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full ${
                step.completed ? "bg-[#10B981]" : "bg-[#F3F4F6]"
              }`}
            >
              {step.completed ? (
                <FiCheckCircle className="text-white text-xl" />
              ) : (
                <span className="text-[#6B7280] font-medium">{index + 1}</span>
              )}
            </div>
            <div className="flex-1">
              <h3
                className={`font-medium ${
                  step.completed ? "text-[#10B981]" : "text-[#2E2E2E]"
                }`}
              >
                {step.title}
              </h3>
              <p className="text-sm text-[#71717A] mt-1">{step.description}</p>
            </div>
            <button
              className={`flex items-center gap-1 px-4 py-2 rounded-md text-sm font-medium ${
                step.completed
                  ? "text-[#10B981] bg-white border border-[#D1FAE5]"
                  : "text-white bg-[#0C63E7] hover:bg-[#0A56CB]"
              }`}
            >
              {step.action}
              {!step.completed && <FiArrowRight className="ml-1" />}
            </button>
          </div>
        ))}
      </div>

      {/* Help Section */}
      <div className="mt-12 border-t border-[#EDEDF2] pt-8">
        <h3 className="text-lg font-medium text-[#2E2E2E] mb-6">
          Need help getting started?
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Guide Card */}
          <div className="border border-[#EDEDF2] rounded-lg p-4 hover:bg-[#F9FAFB] transition-colors cursor-pointer">
            <div className="flex items-start gap-3">
              <div className="bg-[#F0F9FF] p-2 rounded-lg">
                <FiFileText className="text-[#0C63E7] text-xl" />
              </div>
              <div>
                <h4 className="font-medium text-[#2E2E2E]">Read Our Guide</h4>
                <p className="text-sm text-[#71717A] mt-1">
                  Learn how to create successful fundraisers
                </p>
              </div>
            </div>
          </div>

          {/* Support Card */}
          <div className="border border-[#EDEDF2] rounded-lg p-4 hover:bg-[#F9FAFB] transition-colors cursor-pointer">
            <div className="flex items-start gap-3">
              <div className="bg-[#F0F9FF] p-2 rounded-lg">
                <FiHelpCircle className="text-[#0C63E7] text-xl" />
              </div>
              <div>
                <h4 className="font-medium text-[#2E2E2E]">Contact Support</h4>
                <p className="text-sm text-[#71717A] mt-1">
                  Get help from our support team
                </p>
              </div>
            </div>
          </div>

          {/* Resources Card */}
          <div className="border border-[#EDEDF2] rounded-lg p-4 hover:bg-[#F9FAFB] transition-colors cursor-pointer">
            <div className="flex items-start gap-3">
              <div className="bg-[#F0F9FF] p-2 rounded-lg">
                <FiMail className="text-[#0C63E7] text-xl" />
              </div>
              <div>
                <h4 className="font-medium text-[#2E2E2E]">Email Resources</h4>
                <p className="text-sm text-[#71717A] mt-1">
                  Get tips delivered to your inbox
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Inspiration Section */}
      <div className="mt-12 border-t border-[#EDEDF2] pt-8">
        <h3 className="text-lg font-medium text-[#2E2E2E] mb-6">
          Successful Fundraiser Examples
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border border-[#EDEDF2] rounded-lg p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-[#E4E4E7] rounded-lg"></div>
              <div>
                <h4 className="font-medium">Medical Relief Fund</h4>
                <p className="text-sm text-[#71717A]">Raised $25,000</p>
              </div>
            </div>
            <p className="text-sm text-[#424242]">
              See how Sarah funded her mother cancer treatment through
              community support.
            </p>
          </div>
          <div className="border border-[#EDEDF2] rounded-lg p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-[#E4E4E7] rounded-lg"></div>
              <div>
                <h4 className="font-medium">Education Fund</h4>
                <p className="text-sm text-[#71717A]">Raised $18,500</p>
              </div>
            </div>
            <p className="text-sm text-[#424242]">
              How a teacher crowdfunded classroom supplies for underprivileged
              students.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}