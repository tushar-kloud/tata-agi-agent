import Link from "next/link";

export function AboutSection() {
  return (
    <section className="py-16 bg-white" id="about">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-[#224473] mb-10">
          About TATA AIG
        </h2>

        <div className="max-w-4xl mx-auto text-gray-700 text-sm leading-relaxed space-y-4">
          <p>
            Tata AIG General Insurance Company Limited is a joint venture company between Tata Group and American International Group (AIG). Tata AIG General Insurance Company Limited celebrates 24 years of service as on 2025, since it commenced operations in India on January 22, 2001.
          </p>

          <p>
            The Company has grown strongly to emerge as the preferred private general insurance company in India with several pioneering firsts to its credit. Driven by a mission to create better tomorrows for Customers by delivering trustworthy and innovative risk solutions, Tata AIGs broad portfolio of protection covers are backed by years of professional expertise in product offerings, exceptional service capabilities and seamless claims process management.
          </p>

          <p>
            The Company offers a wide range of general insurance covers for businesses and individuals including a comprehensive range of general insurance products for Liability, Marine Cargo, Personal Accident, Travel, Rural-Agriculture Insurance, Extended Warranty etc.
          </p>

          <p>
            As on March 31, 2024, Tata AIG General Insurance Company Limited recorded its Gross Written Premium (GWP) at 13,606 Crores. With 249 offices spread across the country, Tata AIG General Insurance Company Limited has a robust multi-channel distribution network of 102,142 plus licensed agents including POSP, 685+ licensed brokers and bancassurance partners; a workforce of 8,827+ employees, including 750+ full time claim experts, spread over 249 locations, tie-ups with 12000+ workshops and 12000+ network hospitals and worldwide network of claim servicing partners and a dedicated customer service & operations team, consistently delivering superior service experiences, powered by the latest innovations in technology.
          </p>

          <div className="pt-4">
            <Link
              href="#know-more"
              className="text-[#33b1d4] hover:underline inline-flex items-center"
            >
              Read More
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
                className="ml-1 w-4 h-4"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
