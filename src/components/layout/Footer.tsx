import Image from "next/image";
import Link from "next/link";

interface FooterLinkProps {
  href: string;
  label: string;
}

function FooterLink({ href, label }: FooterLinkProps) {
  return (
    <li className="mb-2">
      <Link
        href={href}
        className="text-gray-600 hover:text-[#33b1d4] text-sm"
      >
        {label}
      </Link>
    </li>
  );
}

export function Footer() {
  return (
    <footer className="bg-gray-100 pt-12 pb-6">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="mb-6">
              <Link href="/">
                <Image
                  src="/images/logo.png"
                  alt="TATA AIG Logo"
                  width={120}
                  height={48}
                  className="mb-4"
                />
              </Link>
            </div>

            <div className="mb-6">
              <p className="text-sm text-gray-600 mb-4">
                Download Our App
              </p>
              <div className="flex space-x-3">
                <Link href="https://taig.in/TAGINS/f10b6e5" target="_blank" rel="noopener noreferrer">
                  <Image
                    src="/images/play-store.svg"
                    alt="Get it on Google Play"
                    width={100}
                    height={30}
                    className="h-8 w-auto"
                  />
                </Link>
                <Link href="https://taig.in/TAGINS/f10b6e5" target="_blank" rel="noopener noreferrer">
                  <Image
                    src="/images/app-store.svg"
                    alt="Download on App Store"
                    width={100}
                    height={30}
                    className="h-8 w-auto"
                  />
                </Link>
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-4">
                Follow Us
              </p>
              <div className="flex space-x-4">
                <Link href="https://www.facebook.com/TATAAIGINDIA/" target="_blank" rel="noopener noreferrer">
                  <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-[#224473] hover:bg-[#33b1d4] hover:text-white transition-colors">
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
                    >
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                  </div>
                </Link>

                <Link href="https://www.linkedin.com/company/tata-aig" target="_blank" rel="noopener noreferrer">
                  <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-[#224473] hover:bg-[#33b1d4] hover:text-white transition-colors">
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
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect width="4" height="12" x="2" y="9" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </div>
                </Link>

                <Link href="https://twitter.com/tataaigindia" target="_blank" rel="noopener noreferrer">
                  <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-[#224473] hover:bg-[#33b1d4] hover:text-white transition-colors">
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
                    >
                      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                    </svg>
                  </div>
                </Link>

                <Link href="https://www.instagram.com/tataaigofficial" target="_blank" rel="noopener noreferrer">
                  <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-[#224473] hover:bg-[#33b1d4] hover:text-white transition-colors">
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
                    >
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                  </div>
                </Link>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#224473] mb-4">Company</h3>
            <ul>
              <FooterLink href="#about-us" label="About Us" />
              <FooterLink href="#careers" label="Careers" />
              <FooterLink href="#media" label="Media" />
              <FooterLink href="#csr" label="CSR" />
              <FooterLink href="#public-disclosures" label="Public Disclosures" />
              <FooterLink href="#whistleblower" label="Whistleblower Policy" />
              <FooterLink href="#contact-us" label="Contact Us" />
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#224473] mb-4">Resources</h3>
            <ul>
              <FooterLink href="#blogs" label="Blogs" />
              <FooterLink href="#faqs" label="FAQs" />
              <FooterLink href="#awards" label="Awards" />
              <FooterLink href="#glossary" label="Glossary" />
              <FooterLink href="#investor-relations" label="Investor Relations" />
              <FooterLink href="#privacy-policy" label="Privacy Policy" />
              <FooterLink href="#gst" label="Update Credit Of Conduct" />
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#224473] mb-4">Services</h3>
            <ul>
              <FooterLink href="#claim-process" label="Claim Process" />
              <FooterLink href="#branches" label="Branches" />
              <FooterLink href="#renewals" label="Renewals" />
              <FooterLink href="#self-service" label="Self Service" />
              <FooterLink href="#careers" label="Careers" />
              <FooterLink href="#grievance-redressal" label="Grievance Redressal" />
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#224473] mb-4">Group Companies</h3>
            <ul>
              <FooterLink href="https://www.tata.com" label="TATA.com" />
              <FooterLink href="https://www.aig.com" label="AIG.com" />
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <Link href="#health-insurance" className="text-xs text-gray-600 hover:text-[#33b1d4]">
              Health Insurance
            </Link>
            <Link href="#motor-insurance" className="text-xs text-gray-600 hover:text-[#33b1d4]">
              Motor Insurance
            </Link>
            <Link href="#travel-insurance" className="text-xs text-gray-600 hover:text-[#33b1d4]">
              Travel Insurance
            </Link>
            <Link href="#other-insurance" className="text-xs text-gray-600 hover:text-[#33b1d4]">
              Other Insurance
            </Link>
          </div>

          <div className="text-center">
            <p className="text-xs text-gray-500">
              © 2025 TATA AIG General Insurance Company Limited. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
