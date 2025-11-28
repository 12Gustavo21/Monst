export default function index() {
  return (
    <>
      <section className="py-20">
        <div className="container mx-auto">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mx-auto mb-8 max-w-md">
              <span className=" text-sm text-gray-400">Contact Us</span>
              <h2 className="mt-2 font-[Poppins] text-4xl font-bold leading-[3.2rem]">
                We will <span className="text-blue-500">be glad</span> to hear from you!
              </h2>
            </div>
            <div>
              <form>
                <div className="mb-4 text-sm">
                  <span className="mr-4 font-semibold">Departament:</span>
                  <label className="mr-4">
                    <input
                      className="mr-1 outline-none focus:ring-0"
                      type="radio"
                      name="department"
                      value="1"
                      defaultChecked
                    />
                    <span>Support</span>
                  </label>
                  <label>
                    <input
                      className="mr-1 outline-none focus:ring-0"
                      type="radio"
                      name="department"
                      value="2"
                    />
                    <span>Sales</span>
                  </label>
                </div>
                <div className=" mb-4">
                  <input
                    className="outline-noneplaceholder:font-semibold w-full rounded border-none bg-gray-50 p-4 text-xs font-semibold leading-none placeholder-gray-400 focus:ring-0 dark:bg-slate-900 dark:text-slate-100 dark:placeholder-gray-500"
                    type="text"
                    placeholder="Subject"
                  />
                </div>
                <div className=" mb-4">
                  <input
                    className="outline-noneplaceholder:font-semibold w-full rounded border-none bg-gray-50 p-4 text-xs font-semibold leading-none placeholder-gray-400 focus:ring-0 dark:bg-slate-900 dark:text-slate-100 dark:placeholder-gray-500"
                    type="text"
                    placeholder="Name"
                  />
                </div>
                <div className=" mb-4">
                  <input
                    className="outline-noneplaceholder:font-semibold w-full rounded border-none bg-gray-50 p-4 text-xs font-semibold leading-none placeholder-gray-400 focus:ring-0 dark:bg-slate-900 dark:text-slate-100 dark:placeholder-gray-500"
                    type="email"
                    placeholder="name@example.com"
                  />
                </div>
                <div className=" mb-4">
                  <textarea
                    className="outline-noneplaceholder:font-semibold h-24 w-full resize-none rounded border-none bg-gray-50 p-4 text-xs font-semibold leading-none placeholder-gray-400 focus:ring-0 dark:bg-slate-900 dark:text-slate-100 dark:placeholder-gray-500"
                    placeholder="Message..."
                  ></textarea>
                </div>
                <div className=" mb-4">
                  <label className="flex rounded bg-transparent px-2">
                    <input className="hidden" type="file" name="Choose file" />
                    <span
                      className="my-1 ml-auto cursor-pointer rounded bg-gray-500 px-4 py-3 font-[Montserrat] text-xs font-semibold leading-none text-white outline-none hover:bg-gray-600 focus:ring-0"
                    >
                      Browse</span
                    >
                  </label>
                </div>
                <div className=" flex items-center justify-between">
                  <label>
                    <input
                      className="mr-1 outline-none focus:ring-0 rounded"
                      type="checkbox"
                      name="terms"
                      value="1"
                    />
                    <span className="font-[Montserrat] text-sm font-semibold"
                    >I agree to terms and conditions.</span
                    >
                  </label>
                  <button
                    className="rounded bg-blue-500 px-8 py-4 font-[Montserrat] text-sm font-semibold leading-none text-white hover:bg-blue-700"
                    type="submit">Submit</button
                  >
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
