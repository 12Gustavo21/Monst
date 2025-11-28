import Image from "next/image"

export default function index() {
  return (
    <>
      <section className="py-12">
        <div className="container py-12 mx-auto px-4">
          <div className="flex flex-wrap">
            <div className="w-full md:w-1/2 px-3 order-1 md:order-0">
              <div className="max-w-md">
                <h3 className="mb-4 text-3xl md:text-3xl font-bold font-heading">
                  How we work?
                </h3>
                <p className="mb-6 leading-loose text-blueGray-400">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                  luctus eget justo et iaculis.
                </p>
                <ul>
                  <li className="py-4">
                    <span className="inline-block py-2 px-4 mr-4 text-xs font-semibold bg-blue-500 text-white rounded">
                      1
                    </span>
                    <span>Expand Your Reach</span>
                  </li>
                  <li className="py-4">
                    <span className="inline-block py-2 px-4 mr-4 text-xs font-semibold bg-blue-500 text-white rounded">
                      2
                    </span>
                    <span>Annualized Growth</span>
                  </li>
                  <li className="pt-4">
                    <span className="inline-block py-2 px-4 mr-4 text-xs font-semibold bg-blue-500 text-white rounded">
                      3
                    </span>
                    <span>Book Your Providers</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="w-full md:w-1/2 px-3 order-0 md:order-1 mb-12 md:mb-0">
              <Image
                className="sm:max-w-sm lg:max-w-full mx-auto"
                src="/img/home/illustrations/podcast.svg"
                alt="Podcast"
                width={500}
                height={500}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
