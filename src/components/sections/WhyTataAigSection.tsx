"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

interface StatCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  link?: {
    text: string;
    href: string;
  };
}

function StatCard({ title, description, icon, link }: StatCardProps) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="w-16 h-16 rounded-full bg-[#f0f2f3] border border-[#e0e3e5] flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-[#224473] font-semibold text-lg mb-1">{title}</h3>
      <p className="text-sm text-gray-600 mb-2">{description}</p>
      {link && (
        <Link
          href={link.href}
          className="text-xs text-[#33b1d4] hover:underline inline-flex items-center"
        >
          {link.text}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="ml-1 w-3 h-3"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </Link>
      )}
    </div>
  );
}

export function WhyTataAigSection() {
  // Using client-side rendering for the illustration
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <section className="py-16 bg-white" id="why-tata-aig">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-[#224473] mb-10">
          Why TATA AIG
        </h2>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-10 mb-16">
            <StatCard
              title="1 Cr +"
              description="Policies Issued last year"
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#33b1d4"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                  <path d="M15 2H9a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1Z" />
                  <path d="M12 11h4" />
                  <path d="M12 16h4" />
                  <path d="M8 11h.01" />
                  <path d="M8 16h.01" />
                </svg>
              }
            />

            <StatCard
              title="5 Cr +"
              description="Customers Served since Inception"
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#33b1d4"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              }
            />

            <StatCard
              title="Instant Policy"
              description="For All Products"
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#33b1d4"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              }
            />

            <StatCard
              title="7500+"
              description="Network Garages"
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#33b1d4"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 12V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6" />
                  <rect width="8" height="6" x="2" y="14" rx="2" />
                  <path d="M14 4v4" />
                  <path d="M10 4v4" />
                  <path d="M8 14v.01" />
                </svg>
              }
              link={{
                text: "View Motor Insurance",
                href: "#motor-insurance"
              }}
            />

            <StatCard
              title="12,000+"
              description="Hospitals"
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#33b1d4"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
              }
              link={{
                text: "View Health Insurance",
                href: "#health-insurance"
              }}
            />

            <StatCard
              title="200+"
              description="Destinations Covered"
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#33b1d4"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" />
                </svg>
              }
              link={{
                text: "View Travel Insurance",
                href: "#travel-insurance"
              }}
            />
          </div>

          {isMounted && (
            <div className="flex justify-center">
              <Image
                src="/images/why-tata-aig-illustration.svg"
                alt="TATA AIG Illustration"
                width={600}
                height={300}
                priority
                className="w-auto h-auto max-w-full"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
