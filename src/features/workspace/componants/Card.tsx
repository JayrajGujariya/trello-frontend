import { useState, type FC } from "react";
import { useDispatch } from "react-redux";
import { openForm } from "../store/formStateSlice";
import { Pencil, Trash } from "lucide-react";
import { TaskForm } from "./TaskForm";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { axiosInstance } from "@/api";

type CardProp = {
  cardFormData?: any;
  status?: string;
  cardInfo: {
    id?: number;
    title?: string;
    status?: string;
    parentId?: number;
    description?: string;
    priority?: string;
    assignee?: string;
    duedate?: string;
  };
};



export const Card: FC<CardProp> = ({ cardInfo, status }) => {
  const dispatch = useDispatch();
  const [editForm, setEditForm] = useState(false);
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: async (id:number) => {
      let result = await axiosInstance.delete(`/task/delete/${id}`);
      return result.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey:['taskdata']
      })
      alert("task deleted sucessfully");
    },
  });

  cardInfo = {
    ...cardInfo,
    status: status,
  };
  const handleDelete = (id: number) => {
    mutation.mutate(id)
  };

  const handleClick = () => {
    setEditForm(true);
    dispatch(openForm());
  };

  const handleCloseModal = () => {
    setEditForm(false);
  };

  return (
    <>
      <div className="flex justify-between">
        <p className="cursor-move !important"> {cardInfo.title}</p>
        <div className="flex gap-2">
          <Pencil
            className="w-4 h-4 cursor-pointer opacity-40 !important"
            onClick={handleClick}
          />
          <Trash
            className="w-4 h-4 cursor-pointer opacity-40 !important"
            onClick={() => handleDelete(Number(cardInfo.id))}
          />
        </div>
      </div>
      {editForm && <TaskForm cardInfo={cardInfo} onClose={handleCloseModal} />}
    </>
  );
};
