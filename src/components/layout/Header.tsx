import Link from "next/link";
import Image from "next/image";

export function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto py-3 px-4 md:px-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <Image
                src="/images/logo.png"
                alt="TATA AIG Logo"
                width={80}
                height={32}
                priority
              />
            </Link>
          </div>

          <nav className="hidden md:flex items-center space-x-6">
            <Link
              href="#personal"
              className="text-sm font-medium text-[#224473] border-b-2 border-[#33b1d4] py-1"
            >
              Personal
            </Link>
            <Link
              href="#business"
              className="text-sm font-medium text-gray-600 hover:text-[#224473] py-1"
            >
              Business
            </Link>
            <Link
              href="#renewal"
              className="text-sm font-medium text-gray-600 hover:text-[#224473] py-1"
            >
              Renewal
            </Link>
            <Link
              href="#claims"
              className="text-sm font-medium text-gray-600 hover:text-[#224473] py-1"
            >
              Claims
            </Link>
            <Link
              href="#support"
              className="text-sm font-medium text-gray-600 hover:text-[#224473] py-1"
            >
              Support
            </Link>
            <Link
              href="#my-policy"
              className="text-sm font-medium text-gray-600 hover:text-[#224473] py-1"
            >
              My Policy
            </Link>
          </nav>

          <div className="md:hidden">
            <button
              className="flex items-center p-2 rounded-md text-gray-600 hover:text-[#224473] hover:bg-gray-100"
              aria-label="Menu"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
