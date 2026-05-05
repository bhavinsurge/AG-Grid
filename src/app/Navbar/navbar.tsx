import {
  faGithub,
  faXTwitter,
  faSquareFacebook,
  faLinkedin,
  faSquareWhatsapp,
} from "@fortawesome/free-brands-svg-icons";
import {
  faHouse,
  faCircleInfo,
  faUserGear,
  faBriefcase,
  faFileInvoice,
  faAddressBook,
  faBasketballBall,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

export default function Navbar() {
  return (
    <div>
      <aside
        id="logo-sidebar"
        className="fixed top-0 left-0 z-40 w-64 h-screen transition-transform -translate-x-full sm:translate-x-0"
        aria-label="Sidebar"
      >
        <div className="h-full px-3 py-4 overflow-y-auto bg-gray-50 dark:bg-black ">
          <div className="outline border-b border-gray-200">
            <a
              href="#" // for refersh
              className="flex items-center ps-2.5 mb-5"
            >
              <span className=" self-center text-2xl font-semibold whitespace-nowrap dark:text-white">
                B &_H <span className="text-red-300">Group</span>
              </span>
            </a>
          </div>
          <ul className="space-y-2 font-medium  border-gray-200 dark:border-gray-700">
            <li>
              <a
                href="#home"
                className="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group"
              >
                <FontAwesomeIcon
                  icon={faHouse}
                  className="w-5 h-5 text-gray-500 transition duration-75 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white"
                />
                <span className="ms-3">Home</span>
              </a>
            </li>

            <li>
              <a
                href="#about"
                className="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group"
              >
                <FontAwesomeIcon
                  icon={faCircleInfo}
                  className="w-5 h-5 text-gray-500 transition duration-75 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white"
                />
                <span className="flex-1 ms-3 whitespace-nowrap">About</span>
              </a>
            </li>
            <li>
              <a
                href="#service"
                className="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group"
              >
                <FontAwesomeIcon
                  icon={faUserGear}
                  className="w-5 h-5 text-gray-500 transition duration-75 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white"
                />
                <span className="flex-1 ms-3 whitespace-nowrap">SERVICES</span>
              </a>
            </li>
            <li>
              <a
                href="#work"
                className="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group"
              >
                <FontAwesomeIcon
                  icon={faBriefcase}
                  className="w-5 h-5 text-gray-500 transition duration-75 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white"
                />
                <span className="flex-1 ms-3 whitespace-nowrap">WORKS</span>
              </a>
            </li>
            <li>
              <a
                href="#"
                className="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group"
              >
                <FontAwesomeIcon
                  icon={faFileInvoice}
                  className="w-5 h-5 text-gray-500 transition duration-75 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white"
                />
                <span className="flex-1 ms-3 whitespace-nowrap">BLOGS</span>
              </a>
            </li>
            <li>
              <a
                href="#"
                className="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group"
              >
                <FontAwesomeIcon
                  icon={faAddressBook}
                  className="w-5 h-5 text-gray-500 transition duration-75 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white"
                />
                <span className="flex-1 ms-3 whitespace-nowrap">CONTACT</span>
              </a>
            </li>
            {/* https://discord.com/channels/@me------------------------- */}
            <div className="grid grid-cols-3 place-items-baseline pt-[330px]">
              <li>
                <a
                  href="https://dribbble.com/BhavinSurge"
                  className="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 justify-center"
                >
                  <FontAwesomeIcon
                    icon={faBasketballBall}
                    className="w-5 h-5"
                  />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/bhavinsurge"
                  className="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 justify-center"
                >
                  <FontAwesomeIcon icon={faGithub} className="w-5 h-5" />
                </a>
              </li>
              <li>
                <a
                  href="https://x.com/BhavinSurge"
                  className="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 justify-center"
                >
                  <FontAwesomeIcon icon={faXTwitter} className="w-5 h-5" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/gajjarart02/"
                  className="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 justify-center"
                >
                  <FontAwesomeIcon
                    icon={faSquareFacebook}
                    className="w-5 h-5"
                  />
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/feed/"
                  className="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 justify-center"
                >
                  <FontAwesomeIcon icon={faLinkedin} className="w-5 h-5" />
                </a>
              </li>
              <li>
                <a
                  href="https://web.whatsapp.com/"
                  className="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 justify-center"
                >
                  <FontAwesomeIcon
                    icon={faSquareWhatsapp}
                    className="w-5 h-5"
                  />
                </a>
              </li>
            </div>
          </ul>
          <p className="pt-5 text-white text-[10px]">
            Copyright ©2025 Bhavin Suthar.
            <br /> All right reserved.
          </p>
        </div>
      </aside>
    </div>
  );
}
