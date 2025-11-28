import Image from "next/image"

export default function index() {
  return (
    <>
      <section className="bg-gray-50 py-24 dark:bg-slate-800">
        <div className="container mx-auto">
          <div className="flex flex-wrap lg:flex-nowrap">
            <div className="mx-auto flex flex-wrap lg:max-w-sm">
              <Image
                className="jump mx-auto sm:max-w-sm lg:max-w-full"
                loading="lazy"
                src="/img/home/illustrations/tasks.svg"
                alt="A man and a woman making tasks"
                width={400}
                height={400}
              />
            </div>
            <div className="w-full lg:w-auto">
              <div className="lg:pl-32">
                <div className="mb-4">
                  <span className="rounded-xl bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600"
                  >Why choose us</span
                  >
                  <h2 className="mt-3 font-[Poppins] text-4xl font-bold leading-[3.2rem]">Key Features</h2>
                </div>
                <div className="flex items-start py-4">
                  <div className="mr-5 w-8 text-blue-500">
                    <svg
                      className="h-8 w-8"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      ></path>
                    </svg>
                  </div>
                  <div>
                    <h3 className="mb-2 font-[Poppins] text-xl font-semibold">Expand Your Reach</h3>
                    <p className="font-[Montserrat] leading-loose text-gray-400">
                      Lorem ipsum dolor, sit amet consectetur adipisicing elit. Veritatis expedita animi.
                    </p>
                  </div>
                </div>
                <div className="flex items-start py-4">
                  <div className="mr-5 w-8 text-blue-500">
                    <svg
                      className="h-8 w-8"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"
                      ></path>
                    </svg>
                  </div>
                  <div>
                    <h3 className="mb-2 font-[Poppins] text-xl font-semibold">Annualized Growth</h3>
                    <p className="font-[Montserrat] leading-loose text-gray-400">
                      Lorem ipsum dolor, sit amet consectetur adipisicing elit. Veritatis expedita animi.
                    </p>
                  </div>
                </div>
                <div className="flex items-start py-4">
                  <div className="mr-5 w-8 text-blue-500">
                    <svg
                      className="h-8 w-8"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
                      ></path>
                    </svg>
                  </div>
                  <div>
                    <h3 className="mb-2 font-[Poppins] text-xl font-semibold">Book Your Providers</h3>
                    <p className="font-[Montserrat] leading-loose text-gray-400">
                      Lorem ipsum dolor, sit amet consectetur adipisicing elit. Veritatis expedita animi.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
