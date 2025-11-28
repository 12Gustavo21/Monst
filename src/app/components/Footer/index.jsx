import Image from 'next/image';

export default function index() {
  return (
    <>
      <footer>
        {/* Footer */}
        <section className="relative footer-2 border-t border-gray-100 dark:bg-slate-900 dark:border-slate-700">
          <div className="hidden lg:block absolute inset-0 w-1/2 ml-auto bg-blueGray-50"></div>
          <div className="container mx-auto px-4">
            <div className="relative flex flex-wrap -mx-4">
              <div className="w-full lg:w-1/2 pt-20 px-4 max-w-lg lg:max-w-full mx-auto lg:mx-0 text-center lg:text-left">
                <a className="inline-block mx-auto lg:ml-0 text-3xl font-semibold leading-none" href="#">
                  <Image className="h-10" src="/img/icon.svg" alt="Monst Logo" width={40} height={40} />
                </a>
                <div className="mt-12 mb-16">
                  <p className="mb-4 text-xs text-blueGray-400 text-center lg:text-left">Subscribe and stay fully connected with product.</p>
                  <div className="flex flex-wrap lg:flex-nowrap items-center">
                    <div className="flex w-full lg:w-2/3 mb-3 lg:mb-0 px-4 bg-blueGray-50 rounded">
                      <input className="w-full py-4 pl-3 text-xs text-blueGray-400 bg-blueGray-50 outline-none" type="text" placeholder="Type your e-mail" />
                    </div>
                    <button className="hover-up-2 w-full lg:w-auto py-4 px-8 lg:ml-6 text-xs text-white font-semibold leading-none bg-blue-400 hover:bg-blue-500 rounded" type="submit">Sign Up</button>
                  </div>
                </div>
                <div className="hidden lg:block">
                  <p className="text-xs text-blueGray-400">© 2021. All rights reserved.</p>
                  <div className="-mx-2 mt-4">
                    <a className="inline-block px-2" href="#">
                      <Image src="/img/home/icons/facebook-blue.svg" alt="Facebook" width={40} height={40} />
                    </a>
                    <a className="inline-block px-2" href="#">
                      <Image src="/img/home/icons/twitter-blue.svg" alt="Twitter" width={40} height={40} />
                    </a>
                    <a className="inline-block px-2" href="#">
                      <Image src="/img/home/icons/instagram-blue.svg" alt="Instagram" width={40} height={40} />
                    </a>
                  </div>
                </div>
              </div>
              {/* Footer Right Side Links */}
              <div className="relative w-full lg:w-1/2 px-4 pt-40 lg:pl-12">
                <div className="flex flex-row flex-wrap justify-around mb-12">
                  <div className="w-1/2 lg:w-auto mb-12">
                    <h5 className="mb-6 text-lg font-bold font-heading">About</h5>
                    <ul className="space-y-3">
                      <li><a className="text-lg text-blueGray-400 hover:text-blueGray-500" href="#">About us</a></li>
                      <li><a className="text-lg text-blueGray-400 hover:text-blueGray-500" href="#">Portfolio</a></li>
                    </ul>
                  </div>
                  <div className="w-1/2 lg:w-auto mb-12">
                    <h5 className="mb-6 text-lg font-bold font-heading">Quick links</h5>
                    <ul className="space-y-3">
                      <li><a className="text-lg text-blueGray-400 hover:text-blueGray-500" href="#">Team</a></li>
                      <li><a className="text-lg text-blueGray-400 hover:text-blueGray-500" href="#">Pricing</a></li>
                      <li><a className="text-lg text-blueGray-400 hover:text-blueGray-500" href="#">Testimonials</a></li>
                    </ul>
                  </div>
                </div>
                {/* Mobile Footer Socials */}
                <div className="lg:hidden text-center">
                  <p className="text-xs text-blueGray-400">© 2021. All rights reserved.</p>
                  <div className="-mx-2 mt-4">
                    <a className="inline-block px-2" href="#">
                      <Image src="/img/home/icons/facebook-blue.svg" alt="Facebook" width={40} height={40} />
                    </a>
                    <a className="inline-block px-2" href="#">
                      <Image src="/img/home/icons/twitter-blue.svg" alt="Twitter" width={40} height={40} />
                    </a>
                    <a className="inline-block px-2" href="#">
                      <Image src="/img/home/icons/instagram-blue.svg" alt="Instagram" width={40} height={40} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </footer>
    </>
  )
}
