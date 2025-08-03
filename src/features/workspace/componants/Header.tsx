import { MdOutlineWavingHand } from "react-icons/md";
import { useQuery } from "@tanstack/react-query";
import { axiosInstance } from "@/api";
import type { FC } from "react";
export const Header: FC = () => {
    const {data}= useQuery({
    queryKey:['currentuser'],
    queryFn:async ()=>{
      let result=await axiosInstance.get('/user/currentuser');
      return result.data;
    }
  })
  return (
    <div className="p-3 border bg-blue-100 flex justify-end flex-row ">
      <div>
        <p className="inline h-1">
          <span>Welcome</span>
        </p>
        <p>
          <MdOutlineWavingHand className="inline" />
          <span> {data}..</span>
        </p>
      </div>
    </div>
  );
};
