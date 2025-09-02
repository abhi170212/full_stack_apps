import React from "react";
import { CiHome } from "react-icons/ci";
import { FaInternetExplorer } from "react-icons/fa6";
import { MdNotificationsActive } from "react-icons/md";
import { IoBookmarkSharp } from "react-icons/io5";
import { FaUserCircle } from "react-icons/fa";
import { IoMdLogOut } from "react-icons/io";


const LeftSidebar = () => {
  return (
    <div className="w-[20%] mr-5">
      <div>
        <div className="flex items-center my-2 px-4 py-2">
          <img
            width={"44px"}
            className="mx-7"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeDHyyLsk0-8onHYWXmeiak4YmCTuPoX3fZw&s"
            alt="twitter-logo"
          />
        </div>
        <div className="flex items-center my-2 px-4 py-2 hover:bg-gray-200 hover:cursor-pointer rounded-full">
          <div className="flex item-center">
            <div>
              {" "}
              <CiHome size={24} />{" "}
            </div>
            <h1 className="font-bold text-lg ml-2">Home</h1>
          </div>
        </div>

        <div className="flex items-center my-2 px-4 py-2 hover:bg-gray-200 hover:cursor-pointer rounded-full">
          <div className="flex item-center">
            <div>
              {" "}
              <FaInternetExplorer size={24} />
            </div>
            <h1 className="font-bold text-lg ml-2">Explore</h1>
          </div>
        </div>

        <div className="flex items-center my-2 px-4 py-2 hover:bg-gray-200 hover:cursor-pointer rounded-full">
          <div className="flex item-center">
            <div>
              {" "}
              <MdNotificationsActive size={24} />
            </div>
            <h1 className="font-bold text-lg ml-2">Notifications</h1>
          </div>
        </div>

        <div className="flex items-center my-2 px-4 py-2 hover:bg-gray-200 hover:cursor-pointer rounded-full">
          <div className="flex item-center">
            <div>
              {" "}
            <IoBookmarkSharp size={24} />
            </div>
            <h1 className="font-bold text-lg ml-2">BookMarks</h1>
          </div>
        </div>

        <div className="flex items-center my-2 px-4 py-2 rounded-full hover:bg-gray-200 hover:cursor-pointer ">
          <div className="flex item-center">
            <div>
              {" "}
            <FaUserCircle size={24} />
            </div>
            <h1 className="font-bold text-lg ml-2">Profile</h1>
          </div>
        </div>

        <div className="flex items-center my-2 px-4 py-2 hover:bg-gray-200 hover:cursor-pointer rounded-full">
          <div className="flex item-center">
            <div>
              {" "}
             <IoMdLogOut size={24} />
            </div>
            <h1 className="font-bold text-lg ml-2">Logout</h1>
          </div>
        </div>
        <button className="px-4 py-2 border-none text-md bg-white hover:cursor-pointer w-full rounded-full font-bold text-lg">
          Post
        </button>
      </div>
    </div>
  );
};

export default LeftSidebar;
