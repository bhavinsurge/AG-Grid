import {
  faArrowUpRightFromSquare,
  faHouse,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

export default function Work() {
  return (
    <div id="work" className="pt-28 pl-28 sm:ml-64 h-screen border-b-2">
      <h4 className="text-[18px] italic font-[600]">Work</h4>
      <h2 className="text-[48px] font-[700] uppercase">recent project</h2>
      <div className="">
        <div className="mt-10 pb-8 grid grid-cols-2 border-b-2 mr-14">
          <div className="grid grid-cols-2">
            <section>
              <a href="">
                <h5 className="text-[18px] italic font-[600]">
                  Frontend with CRUD-API
                </h5>
                <h4 className="text-[30px] font-[600] leading-8 mt-8 mb-3">
                  Login & Logout
                  <br />
                  With
                  <br />
                  Authentication
                </h4>
                <FontAwesomeIcon
                  icon={faArrowUpRightFromSquare}
                  className="w-7 h-7 text-gray-500"
                />
              </a>
            </section>
            <section>
              <img
                src="/Authentication.png"
                alt=""
                className="h-[180px] w-[200px] rounded-lg"
              ></img>
            </section>
          </div>

          <div className="grid grid-cols-2 ml-10">
            <section>
              <a href="">
                <h5 className="text-[18px] italic font-[600]">
                  Frontend with CRUD-API
                </h5>
                <h4 className="text-[30px] font-[600] leading-8 mt-8 mb-3">
                  Login & Logout
                  <br />
                  With
                  <br />
                  Authentication
                </h4>
                <FontAwesomeIcon
                  icon={faArrowUpRightFromSquare}
                  className="w-7 h-7 text-gray-500"
                />
              </a>
            </section>
            <section>
              <img
                src="/Authentication.png"
                alt=""
                className="h-[180px] w-[200px] rounded-lg"
              ></img>
            </section>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2">
        <div className="grid grid-cols-2">
            <section>
              <a href="">
                <h5 className="text-[18px] italic font-[600]">
                  Frontend with CRUD-API
                </h5>
                <h4 className="text-[30px] font-[600] leading-8 mt-8 mb-3">
                  Login & Logout
                  <br />
                  With
                  <br />
                  Authentication
                </h4>
                <FontAwesomeIcon
                  icon={faArrowUpRightFromSquare}
                  className="w-7 h-7 text-gray-500"
                />
              </a>
            </section>
            <section>
              <img
                src="/Authentication.png"
                alt=""
                className="h-[180px] w-[200px] rounded-lg"
              ></img>
            </section>
          </div>

          <div className="grid grid-cols-2">
            <section>
              <a href="">
                <h5 className="text-[18px] italic font-[600]">
                  Frontend with CRUD-API
                </h5>
                <h4 className="text-[30px] font-[600] leading-8 mt-8 mb-3">
                  Login & Logout
                  <br />
                  With
                  <br />
                  Authentication
                </h4>
                <FontAwesomeIcon
                  icon={faArrowUpRightFromSquare}
                  className="w-7 h-7 text-gray-500"
                />
              </a>
            </section>
            <section>
              <img
                src="/Authentication.png"
                alt=""
                className="h-[180px] w-[200px] rounded-lg"
              ></img>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
