import React from 'react'
// import { IconName } from "react-icons/ai";
import { useState } from 'react'
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle, TransitionChild } from '@headlessui/react'
import { XMarkIcon } from '@heroicons/react/24/outline'



export const Navbar = () => {
  const [open, setOpen] = useState(true)
  return (
    <>
      <div className="navbar border rounded-full lg:w-[75%] m-[auto] mt-[15px]">
        <div className="navbar-start">
          <div>
            <button
              onClick={() => setOpen(true)}
              className="rounded-md bg-gray-950/5 px-2.5 py-1.5 text-sm font-semibold text-gray-900 hover:bg-gray-950/10 btn btn-ghost lg:hidden"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>

            </button>
            <Dialog open={open} onClose={setOpen} className="relative z-10">
              <DialogBackdrop
                transition
                className="fixed inset-0 bg-gray-500/75 transition-opacity duration-500 ease-in-out data-closed:opacity-0"
              />

              <div className="fixed inset-0 overflow-hidden">
                <div className="absolute inset-0 overflow-hidden">
                  <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10 sm:pl-16">
                    <DialogPanel
                      transition
                      className="pointer-events-auto relative w-screen max-w-md transform transition duration-500 ease-in-out data-closed:translate-x-full sm:duration-700"
                    >
                      <TransitionChild>
                        <div className="absolute top-0 left-0 -ml-8 flex pt-4 pr-2 duration-500 ease-in-out data-closed:opacity-0 sm:-ml-10 sm:pr-4">
                          <button
                            type="button"
                            onClick={() => setOpen(false)}
                            className="relative rounded-md text-gray-300 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                          >
                            <span className="absolute -inset-2.5" />
                            <span className="sr-only">Close panel</span>
                            <XMarkIcon aria-hidden="true" className="size-6" />
                          </button>
                        </div>
                      </TransitionChild>
                      <div className="relative flex h-full flex-col overflow-y-auto bg-white py-6 shadow-xl">
                        <div className="px-4 sm:px-6">
                          <DialogTitle className="text-base font-semibold text-gray-900">Panel title</DialogTitle>
                        </div>
                        <div className="relative mt-6 flex-1 px-4 sm:px-6">
                          <ul>
                            <li><a href="#">Home</a></li>
                            <li><a href="./About.jsx">About</a></li>
                            <li><a href="./Projects.jsx">Projects</a></li>
                            <li><a href="./Pages.jsx">Pages</a></li>
                            <li><a href="./Blogs.jsx">Blogs</a></li>
                          </ul>
                        </div>
                      </div>
                    </DialogPanel>
                  </div>
                </div>
              </div>
            </Dialog>
          </div>
          <a className="btn btn-ghost text-xl">Nakama</a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li><a href="#">Home</a></li>
            <li><a href="./About.jsx">About</a></li>
            <li><a href="./Projects.jsx">Projects</a></li>
            <li><a href="./Pages.jsx">Pages</a></li>
            <li><a href="./Blogs.jsx">Blogs</a></li>
          </ul>
        </div>
        <div className="navbar-end">
          <label className="toggle text-base-content">
            <input type="checkbox" value="synthwave" className="theme-controller" />

            <svg aria-label="sun" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></g></svg>

            <svg aria-label="moon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="none" stroke="currentColor"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></g></svg>

          </label>
          <a className="btn rounded-full">Hire Me</a>
        </div>
      </div>
    </>
  )
}

export default Navbar
