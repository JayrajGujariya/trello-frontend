import { type FC } from "react";
import { Card } from "./Card";
import { AddNew } from "./AddNew";
// import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { axiosInstance } from "@/api";
import { useQuery } from "@tanstack/react-query";
// import type { Task } from "../Types";

export const List: FC = () => {
  let dragstartref: (EventTarget & HTMLDivElement) | null = null;

  // const queryClient = useQueryClient();
  // const updateTaskMutation = useMutation({
  //   mutationFn: async (payload: Task) => {
  //     const result = await axiosInstance.patch("/task/update", payload);
  //     return result.data;
  //   },
  //   onSuccess: () => {
  //     queryClient.invalidateQueries({ queryKey: ["taskdata"] });
  //     alert("task updated success");
  //   },
  //   onError: (error: any) => {
  //     alert(error);
  //   },
  // });

  const { data, isLoading } = useQuery({
    queryKey: ["taskdata"],
    queryFn: async () => {
      let result = await axiosInstance.get("/status");
      return result.data;
    },
  });
  const listItems = data || [];
  const dragStartHandler = (ev: React.DragEvent<HTMLDivElement>): void => {
    ev.currentTarget.classList.add("draggstart");
    dragstartref = ev.currentTarget;
    ev.dataTransfer.setData("drag-start-id", (ev.target as HTMLDivElement).id);
  };

  const dragOverHandler = (ev: React.DragEvent<HTMLDivElement>) => {
    ev.preventDefault();
  };
  const dragEndHandler = () => {
    dragstartref?.classList.remove("draggstart");
    dragstartref = null;
  };
  const dropHandler = (ev: React.DragEvent<HTMLDivElement>) => {
    ev.preventDefault();
    // const fromChildrenId = Number(ev.dataTransfer.getData("drag-start-id"));
    // const toTitleId = Number(ev.currentTarget.id);
    dragstartref?.classList.remove("draggstart");
    dragstartref = null;

    // updateTaskMutation.mutate({
    //   id:fromChildrenId,
    //   parentId:toTitleId
    // })
    // dispatch(
    //   updateCardTitle({
    //     from_children_id: fromChildrenId,
    //     to_title_id: toTitleId,
    //     clientY: ev.clientY,
    //     cardHeight: finalHeight,
    //   })
    // );
  };
  if (isLoading) return <p>Loading data...</p>;
  return (
    <>
      {listItems.map((list: any) => (
        <div className="p-3 w-full" key={list.id}>
          <div
            className="p-3 bg-gray-200 rounded"
            onDrop={dropHandler}
            onDragOver={dragOverHandler}
            id={String(list.id)}
          >
            <p className="bg-gray-100 mb-3 px-2 py-1 text-sm font-semibold">
              {list.title}
            </p>
            <div className="flex flex-col gap-2">
              {list.task.map((child: any) => (
                <div
                  key={child.id}
                  id={String(child.id)}
                  className={`bg-blue-300 px-2 py-1 rounded cursor-move ${child.priority} `}
                  draggable
                  onDragStart={dragStartHandler}
                  onDragEnd={dragEndHandler}
                >
                  <Card cardInfo={child} status={list.title} />
                </div>
              ))}
            </div>
            <AddNew type="card" parentId={list.id} />
          </div>
        </div>
      ))}

      <div className="w-full ">
        <div className="p-3 bg-gray-200 rounded-md flex items-start justify-center">
          <AddNew />
        </div>
      </div>
    </>
  );
};
