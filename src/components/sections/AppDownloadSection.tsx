import Image from "next/image";
import Link from "next/link";

export function AppDownloadSection() {
  return (
    <section className="py-16 bg-gray-50" id="app-download">
      <div className="container mx-auto px-4 md:px-6">
        <div className="bg-white rounded-lg shadow-md p-6 md:p-8">
          <div className="flex flex-col md:flex-row items-center">
            <div className="w-full md:w-2/3 pr-0 md:pr-8 mb-8 md:mb-0">
              <h2 className="text-2xl font-bold text-[#224473] mb-6">
                Get our app
              </h2>
              <p className="text-gray-700 mb-6">
                Keep your Policy handy and stay updated on the go!
              </p>

              <ul className="space-y-4 mb-8">
                <li className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#33b1d4] flex items-center justify-center text-white">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <path d="m9 11 3 3L22 4" />
                    </svg>
                  </div>
                  <span className="text-gray-700 text-sm">Download your policy with a single tap</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#33b1d4] flex items-center justify-center text-white">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <path d="m9 11 3 3L22 4" />
                    </svg>
                  </div>
                  <span className="text-gray-700 text-sm">Keep your policies available offline</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#33b1d4] flex items-center justify-center text-white">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <path d="m9 11 3 3L22 4" />
                    </svg>
                  </div>
                  <span className="text-gray-700 text-sm">View network garages/hospitals</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#33b1d4] flex items-center justify-center text-white">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <path d="m9 11 3 3L22 4" />
                    </svg>
                  </div>
                  <span className="text-gray-700 text-sm">Manage all policies across all companies in a single vault</span>
                </li>
              </ul>

              <div className="hidden md:flex items-center space-x-4">
                <Link href="https://taig.in/TAGINS/f10b6e5" target="_blank" rel="noopener noreferrer">
                  <Image
                    src="/images/play-store.svg"
                    alt="Get it on Google Play"
                    width={140}
                    height={42}
                    className="h-11 w-auto"
                  />
                </Link>
                <Link href="https://taig.in/TAGINS/f10b6e5" target="_blank" rel="noopener noreferrer">
                  <Image
                    src="/images/app-store.svg"
                    alt="Download on App Store"
                    width={140}
                    height={42}
                    className="h-11 w-auto"
                  />
                </Link>
              </div>
            </div>

            <div className="w-full md:w-1/3 flex flex-col items-center">
              <div className="relative w-40 h-64 mb-4">
                <Image
                  src="/images/mobile-app.png"
                  alt="TATA AIG Mobile App"
                  fill
                  style={{ objectFit: "contain" }}
                />
              </div>

              <div className="flex flex-col items-center">
                <Image
                  src="/images/qr-code.png"
                  alt="QR Code"
                  width={80}
                  height={80}
                  className="mb-4"
                />

                <div className="flex md:hidden space-x-2">
                  <Link href="https://taig.in/TAGINS/f10b6e5" target="_blank" rel="noopener noreferrer">
                    <Image
                      src="/images/play-store.svg"
                      alt="Get it on Google Play"
                      width={120}
                      height={36}
                      className="h-9 w-auto"
                    />
                  </Link>
                  <Link href="https://taig.in/TAGINS/f10b6e5" target="_blank" rel="noopener noreferrer">
                    <Image
                      src="/images/app-store.svg"
                      alt="Download on App Store"
                      width={120}
                      height={36}
                      className="h-9 w-auto"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
