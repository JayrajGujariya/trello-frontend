import type { FC } from "react";
import { TaskForm } from "./TaskForm";
import { TaskTable } from "./TaskTable";
import { Button } from "@/components/ui/button";
import { useDispatch, useSelector } from "react-redux";
import { openForm } from "../store/formStateSlice";
import type { RootState } from "../store/store";

export const ListView: FC = () => {
    const state=useSelector((store:RootState)=>store.formStateSlice.state)
    const dispatch=useDispatch();
  return (
    <>
      <div className=" pb-4 flex justify-end items-center border-none h-[40px] w-full">
        <div className="p-0 m-0">
           <Button variant="outline" onClick={()=>dispatch(openForm())}>
            Add Task
           </Button>
            {state && <TaskForm/>}
        </div>
      </div>
      <div>
        <TaskTable />
      </div>
    </>
  );
};
