import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="bg-white py-8 md:py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="w-full md:w-1/2 mb-8 md:mb-0">
            <h1 className="text-3xl md:text-4xl font-bold text-[#224473] mb-6">
              Trusted Naam, Fantastic Kaam!
            </h1>

            <div className="bg-white rounded-lg shadow-md p-4 md:p-6 max-w-lg">
              <Tabs defaultValue="car" className="w-full">
                <TabsList className="grid grid-cols-5 mb-6">
                  <TabsTrigger value="car" className="flex flex-col items-center text-xs">
                    <div className="w-10 h-10 rounded-full bg-[#33b1d4] flex items-center justify-center mb-1">
                      <Image
                        src="/images/car-icon.svg"
                        alt="Car Icon"
                        width={24}
                        height={24}
                      />
                    </div>
                    Car
                  </TabsTrigger>
                  <TabsTrigger value="bike" className="flex flex-col items-center text-xs">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center mb-1">
                      <Image
                        src="/images/bike-icon.svg"
                        alt="Bike Icon"
                        width={24}
                        height={24}
                      />
                    </div>
                    Bike
                  </TabsTrigger>
                  <TabsTrigger value="health" className="flex flex-col items-center text-xs">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center mb-1">
                      <Image
                        src="/images/health-icon.svg"
                        alt="Health Icon"
                        width={24}
                        height={24}
                      />
                    </div>
                    Health
                  </TabsTrigger>
                  <TabsTrigger value="travel" className="flex flex-col items-center text-xs">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center mb-1">
                      <Image
                        src="/images/travel-icon.svg"
                        alt="Travel Icon"
                        width={24}
                        height={24}
                      />
                    </div>
                    Travel
                  </TabsTrigger>
                  <TabsTrigger value="more" className="flex flex-col items-center text-xs">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center mb-1">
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
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </div>
                    More
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="car" className="space-y-4">
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs text-gray-500">Your car registration number</label>
                      <Input
                        type="text"
                        placeholder="MH43BM8055"
                        className="mt-1"
                      />
                    </div>
                    <Button className="w-full bg-gradient-to-r from-[#33b1d4] to-[#224473]">
                      Get Plans
                    </Button>
                  </div>

                  <div className="pt-4 space-y-3">
                    <div className="flex items-center space-x-2 text-sm">
                      <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#224473"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                          <circle cx="9" cy="7" r="4" />
                          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                        </svg>
                      </div>
                      <div className="flex-1">Renew your existing TATA AIG car policy</div>
                      <div>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#224473"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="m9 18 6-6-6-6" />
                        </svg>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 text-sm">
                      <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#224473"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                        </svg>
                      </div>
                      <div className="flex-1">Insure your Brand New Car</div>
                      <div>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#224473"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="m9 18 6-6-6-6" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="bike">
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs text-gray-500">Your bike registration number</label>
                      <Input
                        type="text"
                        placeholder="MH43BM8055"
                        className="mt-1"
                      />
                    </div>
                    <Button className="w-full bg-gradient-to-r from-[#33b1d4] to-[#224473]">
                      Get Plans
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="health">
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs text-gray-500">Select your health plan</label>
                      <Input
                        type="text"
                        placeholder="Select Plan"
                        className="mt-1"
                      />
                    </div>
                    <Button className="w-full bg-gradient-to-r from-[#33b1d4] to-[#224473]">
                      Get Plans
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="travel">
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs text-gray-500">Select your travel destination</label>
                      <Input
                        type="text"
                        placeholder="Select Destination"
                        className="mt-1"
                      />
                    </div>
                    <Button className="w-full bg-gradient-to-r from-[#33b1d4] to-[#224473]">
                      Get Plans
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="more">
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs text-gray-500">Select insurance type</label>
                      <Input
                        type="text"
                        placeholder="Select Insurance"
                        className="mt-1"
                      />
                    </div>
                    <Button className="w-full bg-gradient-to-r from-[#33b1d4] to-[#224473]">
                      Get Plans
                    </Button>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>

          <div className="w-full md:w-1/2 flex justify-center">
            <Image
              src="/images/policy-icon.svg"
              alt="Insurance Illustration"
              width={400}
              height={400}
              className="w-auto h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
