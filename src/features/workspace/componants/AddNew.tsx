import { useState, type FC } from "react";
import { z } from "zod";
import { CardObj } from "../model/taskForm.schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { axiosInstance } from "@/api";
import type { Task } from "../Types";
import type { AxiosError } from "axios";

type Props = {
  type?: string;
  parentId?: number;
};
export const AddNew: FC<Props> = ({ type, parentId }) => {
  const [inputvalue, setInputValue] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const [cardOpen, setCardOpen] = useState(false);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    setErrorMsg("");
  };
  const queryClient=useQueryClient()
  const addTaskMutation = useMutation({
    mutationFn: async (payload:Task) => {
      let result = await axiosInstance.post("/task", payload);
      return result.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey:['taskdata']
      })
      alert("task added");
    },
    onError:(error)=>{
      alert(error)
    }
  });

  const addStatusMutation=useMutation({
    mutationFn:async(payload:{
      title:string
    })=>{
      let result=await axiosInstance.post('status',payload);
      return result.data;
    },
    onSuccess:()=>{
      alert('new status added')
      queryClient.invalidateQueries({
        queryKey:['taskdata']
      })
      queryClient.invalidateQueries({
        queryKey:['fetchstatus']
      })
    },
    onError:(error: AxiosError<{ message: string }>)=>{
      // alert('cdasdfw')
      alert(error.response?.data.message)
    }
  })

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const data = CardObj.parse({ inputvalue });
      if (type) {
        if (!parentId) throw new Error("NO ParentId");
        addTaskMutation.mutate({
          title: data.inputvalue,
          parentId: parentId,
          priority: "Low",
          assignee: "",
          duedate: "",
          description: "",
        });
      } else {
        addStatusMutation.mutate({
          title: inputvalue.trim()
        })
      }
      setInputValue("");
      setErrorMsg("");
      setCardOpen(false);
    } catch (error) {
      if (error instanceof z.ZodError) setErrorMsg(error.errors[0].message);
      setCardOpen(true);
    }
  };

  const handleAddBtn = () => {
    setCardOpen(true);
  };

  const handleCancel = () => {
    setInputValue("");
    setCardOpen(false);
  };
  return (
    <div>
      <button onClick={handleAddBtn}>
        {type == "card" ? "Add Task" : "Add Status"}
      </button>
      {cardOpen && (
        <form onSubmit={handleSubmit} className="mt-3">
          <input
            type="text"
            value={inputvalue}
            onChange={handleChange}
            className="bg-blue-100 w-full"
          />
          <div className="flex flex-col">
            <p className="mt-2 ml-3"></p>
            <div>
              <p>{errorMsg}</p>
              <button
                className="m-2 p-2 py-1 bg-red-300 rounded-md h-[40px]"
                onClick={handleCancel}
                type="button"
              >
                Cancel
              </button>
              <button
                className="m-2 p-2 py-1 bg-blue-200 rounded-md h-[40px]"
                type="submit"
              >
                Save
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
};
