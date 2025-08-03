import { useState, type FC } from "react";
import { List } from "./List";
import { ListView } from "./ListView";
export const CardView: FC = () => {
  const [toggle, setToggle] = useState(true);
  return (
    <>
      <div className="flex-start pl-4 m-3">
        <label className="inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            value=""
            className="sr-only peer"
            onClick={() => setToggle((prev) => !prev)}
          />
          <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600 dark:peer-checked:bg-blue-600"></div>
          <span className="ms-3 text-sm font-medium text-gray-900 dark:text-gray-300">
            Toggle View
          </span>
        </label>
      </div>

      <div className="border ml-[28px]  p-3">
        {toggle ? (
          <div className="grid p-3 grid-cols-4">
            <List />
          </div>
        ) : (
          <ListView />
        )}
      </div>
    </>
  );
};
