import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { taskFormSchema } from "../model/taskForm.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useEffect, useState, type FC } from "react";
import { useDispatch, useSelector } from "react-redux";
import { closeForm } from "../store/formStateSlice";
import type { RootState } from "../store/store";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { axiosInstance } from "@/api";
import type { Task } from "../Types";
import type { AxiosError } from "axios";

interface Props {
  cardInfo?: any;
  onClose?: () => void;
}

export const TaskForm: FC<Props> = ({ cardInfo, onClose }) => {
  const [edit, setEdit] = useState(false);
  const [editForm, setEditForm] = useState(false);

  const updateTaskMutation = useMutation({
    mutationFn: async(payload:Task) => {
      const result=await axiosInstance.patch("/task/update", payload);
      return result.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["taskdata"] });
      dispatch(closeForm());
      handleClose();
      alert("task updated success");
    },
    onError: (error: any) => {
      alert(error);
    },
  });
  const queryClient = useQueryClient();
  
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
    onError:(error:AxiosError<{ message: string }>)=>{
      alert(error.response?.data.message)
    }
  });

  const dispatch = useDispatch();
  const state = useSelector((store: RootState) => store.formStateSlice.state);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(taskFormSchema),
    defaultValues: {
      title: "",
      description: "",
      status: "To Do",
      priority: "Low",
      assignee: "",
      duedate: "",
    },
  });

  const { data } = useQuery({
    queryKey: ["fetchstatus"],
    queryFn: async () => {
      let result = await axiosInstance.get("/status");
      return result.data;
    },
  });

  const submit = (data: Task) => {
    if (edit) {
      data.id = cardInfo.id;
      updateTaskMutation.mutate(data)
    } else {
      // alert(JSON.stringify(data))
      addTaskMutation.mutate(data)
      dispatch(closeForm());
      handleClose();
    }
  };

  const handleClose = () => {
    reset();
    setEdit(false);
    setEditForm(false);
    dispatch(closeForm());
    onClose?.();
  };

  useEffect(() => {
    if (cardInfo) {
      setValue("title", cardInfo.title || "");
      setValue("description", cardInfo.description || "");
      setValue("status", cardInfo?.status?.title || cardInfo?.status);
      setValue("priority", cardInfo?.priority || "Low");
      setValue("assignee", cardInfo?.assignee || "");
      setValue("duedate", cardInfo?.duedate || "");
      setEdit(true);
      setEditForm(true);
    } else {
      reset({
        title: "",
        description: "",
        status: "To Do",
        priority: "Low",
        assignee: "",
        duedate: "",
      });
      setEdit(false);
      setEditForm(false);
    }
  }, [cardInfo, setValue, reset]);

  return (
    <Dialog open={state || editForm} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[425px] sm:max-h-[700px] overflow-hidden">
        <form onSubmit={handleSubmit(submit)}>
          <DialogHeader>
            <DialogTitle>{edit ? "Edit Task" : "Add Task"}</DialogTitle>
            <DialogDescription>
              Click save when you are done with all task details.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid gap-3">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                placeholder="Enter title"
                {...register("title")}
              />
              {errors.title && (
                <p className="text-red-500 text-sm">{errors.title.message}</p>
              )}
            </div>

            <div className="grid gap-3">
              <Label htmlFor="description">Description</Label>
              <Input
                id="description"
                placeholder="Enter description"
                {...register("description")}
              />
              {errors.description && (
                <p className="text-red-500 text-sm">
                  {errors.description.message}
                </p>
              )}
            </div>

            <div className="grid gap-3">
              <Label>Status</Label>
              <Select
                value={watch("status")}
                onValueChange={(status) => {
                  setValue("status", status);
                }}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  {data?.map((status: { id: number; title: string }) => (
                    <SelectItem key={status.id} value={status.title as string}>
                      {status.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.status && (
                <p className="text-red-500 text-sm">{errors.status.message}</p>
              )}
            </div>

            <div className="grid gap-3">
              <Label>Priority</Label>
              <Select
                value={watch("priority")}
                onValueChange={(priority) => {
                  setValue("priority", priority);
                }}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Low">Low</SelectItem>
                  <SelectItem value="Medium">Medium</SelectItem>
                  <SelectItem value="High">High</SelectItem>
                </SelectContent>
              </Select>
              {errors.priority && (
                <p className="text-red-500 text-sm">
                  {errors.priority.message}
                </p>
              )}
            </div>

            <div className="grid gap-3">
              <Label htmlFor="assignee">Assignee</Label>
              <Input
                id="assignee"
                placeholder="Enter assignee name"
                {...register("assignee")}
              />
              {errors.assignee && (
                <p className="text-red-500 text-sm">
                  {errors.assignee.message}
                </p>
              )}
            </div>

            <div className="grid gap-3">
              <Label htmlFor="duedate">Due Date</Label>
              <Input
                type="date"
                id="duedate"
                placeholder="Enter due date"
                {...register("duedate")}
              />
              {errors.duedate && (
                <p className="text-red-500 text-sm">{errors.duedate.message}</p>
              )}
            </div>
          </div>

          <DialogFooter>
            <Button type="button" onClick={handleClose} variant="outline">
              Cancel
            </Button>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
