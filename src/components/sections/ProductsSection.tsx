import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface ProductCardProps {
  title: string;
  href: string;
  icon?: string;
}

function ProductCard({ title, href, icon }: ProductCardProps) {
  return (
    <Link href={href}>
      <Card className="h-full hover:shadow-md transition-shadow">
        <CardContent className="flex flex-col items-center p-4">
          <div className="mb-3 flex items-center justify-center w-12 h-12">
            {icon ? (
              <Image src={icon} alt={title} width={24} height={24} />
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#224473"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14" />
                <path d="M2 20h20" />
                <path d="M14 12v.01" />
              </svg>
            )}
          </div>
          <div className="text-center">
            <h3 className="text-sm font-medium text-[#224473]">{title}</h3>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

export function ProductsSection() {
  return (
    <section className="py-16 bg-gray-50" id="products">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-[#224473] mb-10">
          Our Products
        </h2>

        <Tabs defaultValue="business" className="w-full">
          <TabsList className="w-full max-w-md mx-auto bg-transparent flex justify-center mb-8">
            <TabsTrigger value="business" className="data-[state=active]:bg-[#33b1d4] data-[state=active]:text-white rounded-full">
              Business Insurance
            </TabsTrigger>
            <TabsTrigger value="health" className="data-[state=active]:bg-[#33b1d4] data-[state=active]:text-white rounded-full">
              Health Insurance
            </TabsTrigger>
            <TabsTrigger value="motor" className="data-[state=active]:bg-[#33b1d4] data-[state=active]:text-white rounded-full">
              Motor Insurance
            </TabsTrigger>
            <TabsTrigger value="travel" className="data-[state=active]:bg-[#33b1d4] data-[state=active]:text-white rounded-full">
              Travel Insurance
            </TabsTrigger>
          </TabsList>

          <TabsContent value="business">
            <div className="rounded-lg p-6 bg-white mb-6">
              <div className="flex items-center space-x-3 mb-4">
                <Image
                  src="/images/car-icon.svg"
                  alt="Business Insurance"
                  width={24}
                  height={24}
                  className="text-[#224473]"
                />
                <h3 className="text-lg font-semibold text-[#224473]">
                  Business Insurance
                </h3>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                One stop business insurance solutions
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                <ProductCard
                  title="Marine Cargo"
                  href="#marine-cargo"
                />
                <ProductCard
                  title="Group Health"
                  href="#group-health"
                />
                <ProductCard
                  title="Fire & Burglary"
                  href="#fire-burglary"
                />
                <ProductCard
                  title="Marine Open"
                  href="#marine-open"
                />
                <ProductCard
                  title="Workmen Insurance"
                  href="#workmen-insurance"
                />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="health">
            <div className="rounded-lg p-6 bg-white mb-6">
              <div className="flex items-center space-x-3 mb-4">
                <Image
                  src="/images/health-icon.svg"
                  alt="Health Insurance"
                  width={24}
                  height={24}
                  className="text-[#224473]"
                />
                <h3 className="text-lg font-semibold text-[#224473]">
                  Health Insurance
                </h3>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                12,000+ Network Hospitals
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                <ProductCard
                  title="Health Insurance"
                  href="#health-insurance"
                />
                <ProductCard
                  title="TATA AIG Eldercare"
                  href="#eldercare"
                />
                <ProductCard
                  title="Medicare Plus Super Top Up"
                  href="#medicare-plus"
                />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="motor">
            <div className="rounded-lg p-6 bg-white mb-6">
              <div className="flex items-center space-x-3 mb-4">
                <Image
                  src="/images/car-icon.svg"
                  alt="Motor Insurance"
                  width={24}
                  height={24}
                  className="text-[#224473]"
                />
                <h3 className="text-lg font-semibold text-[#224473]">
                  Motor Insurance
                </h3>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                Upto 75% off on Motor Insurance
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                <ProductCard
                  title="Car Insurance"
                  href="#car-insurance"
                />
                <ProductCard
                  title="Bike Insurance"
                  href="#bike-insurance"
                />
                <ProductCard
                  title="Commercial Vehicle Insurance"
                  href="#commercial-vehicle"
                />
                <ProductCard
                  title="Auto Rikshaw Insurance"
                  href="#auto-rikshaw"
                />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="travel">
            <div className="rounded-lg p-6 bg-white mb-6">
              <div className="flex items-center space-x-3 mb-4">
                <Image
                  src="/images/travel-icon.svg"
                  alt="Travel Insurance"
                  width={24}
                  height={24}
                  className="text-[#224473]"
                />
                <h3 className="text-lg font-semibold text-[#224473]">
                  Travel Insurance
                </h3>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                191+ destinations covered
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <ProductCard
                  title="International Travel"
                  href="#international-travel"
                />
                <ProductCard
                  title="Student Travel"
                  href="#student-travel"
                />
                <ProductCard
                  title="Domestic Travel"
                  href="#domestic-travel"
                />
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg text-[#224473]">Other Insurance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                <ProductCard
                  title="Accident Insurance"
                  href="#accident-insurance"
                />
                <ProductCard
                  title="Home Insurance"
                  href="#home-insurance"
                />
                <ProductCard
                  title="Casualty Insurance"
                  href="#casualty-insurance"
                />
                <ProductCard
                  title="Private Client Group Insurance"
                  href="#private-client"
                />
                <ProductCard
                  title="Pradhan Mantri Fasal Bima Yojna"
                  href="#pmfby"
                />
                <ProductCard
                  title="Small Business Insurance"
                  href="#small-business"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
