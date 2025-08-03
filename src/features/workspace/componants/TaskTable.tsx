import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { axiosInstance } from "@/api";
import type { Task } from "../Types";

export const TaskTable = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["taskdata"],
    queryFn: async () => {
      let result = await axiosInstance.get("/status");
      return result.data;
    },
  });

  const queryClient = useQueryClient();
  const updateMutation = useMutation({
    mutationFn: async (payload: Task) => {
      const result = await axiosInstance.patch("/task/update", payload);
      return result.data;
    },
    onSuccess: () => {
      alert("Task updated successfully");
      queryClient.invalidateQueries({ queryKey: ["taskdata"] });
    },
    onError: (error: any) => {
      alert(error);
    },
  });

  const taskData: {
    id: number;
    task: Task[];
    title: string;
    userId: number;
  }[] = data;

  const [searchTitle, setSearchTitle] = useState("");
  const [searchAssignee, setSearchAssignee] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedPriority, setSelectedPriority] = useState("");
  const [editInfo, setEditInfo] = useState<Task>({});

  const handleResetFilter = () => {
    setSearchTitle("");
    setSearchAssignee("");
    setSelectedStatus("");
    setSelectedPriority("");
  };

  const handleEditStart = (child: Task) => {
    setEditInfo(child);
  };

  const handleEditSave = () => {
    if (editInfo.id) {
      updateMutation.mutate(editInfo);
      setEditInfo({});
    }
  };

  const handleChange = (field: string, value: string) => {
    setEditInfo({ ...editInfo, [field]: value });
  };

  const handleDropdownChange = (field: string, value: string) => {
    const updatedTask = { ...editInfo, [field]: value };
    updateMutation.mutate(updatedTask);
    setEditInfo({});
  };

  const statusList: {
    id: number;
    task: Task[];
    title: string;
    userId: number;
  }[] = selectedStatus
    ? taskData.filter((itm) => itm.title === selectedStatus)
    : taskData;

  const titleList = statusList.map((itm) => {
    const childs = itm.task?.filter(
      (child) =>
        searchTitle === "" ||
        child.title?.toLowerCase().includes(searchTitle.toLowerCase())
    );
    return { ...itm, task: childs };
  });

  const assigneeList = titleList.map((itm) => {
    const childs = itm.task?.filter(
      (child) =>
        searchAssignee === "" ||
        child.assignee?.toLowerCase().includes(searchAssignee.toLowerCase())
    );
    return { ...itm, task: childs };
  });

  const priorityList = assigneeList.map((itm) => {
    const childs = itm.task?.filter(
      (child) =>
        selectedPriority === "" ||
        child.priority?.toLowerCase() === selectedPriority.toLowerCase()
    );
    return { ...itm, task: childs };
  });

  const finalList = priorityList.filter(
    (itm) => itm.task && itm.task.length > 0
  );

  const handleKeyDown = (event: React.KeyboardEvent<Element>) => {
    if (event.key === "Escape") {
      setEditInfo({});
    }
    if (event.key === "Enter") {
      handleEditSave();
    }
  };


  return isLoading ? (
    <div>Loading....</div>
  ) : finalList.length==0? <div>No Task</div>:(
    <div>
      <div className="p-4 w-full">
        <div className="flex gap-6">
          <Input
            placeholder="Search by title..."
            className="mb-2 w-[30%]"
            value={searchTitle}
            onChange={(e) => setSearchTitle(e.target.value)}
          />
          <Input
            placeholder="Search by assignee..."
            className="mb-2 w-[30%]"
            value={searchAssignee}
            onChange={(e) => setSearchAssignee(e.target.value)}
          />
        </div>

        <select
          className="border p-1 mr-4 mt-2"
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
        >
          <option value="">All Status</option>
          {taskData.map((status) => (
            <option key={status.id} value={status.title}>
              {status.title}
            </option>
          ))}
        </select>

        <select
          className="border p-1 mr-4 mt-2"
          value={selectedPriority}
          onChange={(e) => setSelectedPriority(e.target.value)}
        >
          <option value="">All Priority</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        <Button className="ml-2 mt-2" onClick={handleResetFilter}>
          Clear All
        </Button>
      </div>

      <div className="p-4 overflow-auto">
        <table className="table-auto w-full border border-collapse border-gray-400 text-sm">
          <thead className="bg-gray-200">
            <tr>
              <th className="border px-4 py-2">Status</th>
              <th className="border px-4 py-2">Title</th>
              <th className="border px-4 py-2">Description</th>
              <th className="border px-4 py-2">Priority</th>
              <th className="border px-4 py-2">Assignee</th>
              <th className="border px-4 py-2">Due Date</th>
            </tr>
          </thead>
          <tbody>
            {finalList.map((status) =>
              status.task?.map((child, idx) => (
                <tr
                  key={`${status.id}-${idx}`}
                  onClick={() =>
                    handleEditStart({ ...child, status: status.title })
                  }
                  onKeyDown={handleKeyDown}
                >
                  <td className="border px-4 py-2">
                    {editInfo?.id === child.id ? (
                      <select
                        defaultValue={editInfo?.status}
                        onChange={(e) =>
                          handleDropdownChange("status", e.target.value)
                        }
                        onBlur={(e) => e.stopPropagation()}
                      >
                        {taskData.map((status) => (
                          <option key={status.id} value={status.title}>
                            {status.title}
                          </option>
                        ))}
                      </select>
                    ) : (
                      status.title
                    )}
                  </td>
                  <td className="border px-4 py-2">
                    {editInfo?.id === child.id ? (
                      <Input
                        defaultValue={editInfo?.title}
                        onChange={(e) => handleChange("title", e.target.value)}
                        onBlur={handleEditSave}
                      />
                    ) : (
                      child.title || ""
                    )}
                  </td>
                  <td className="border px-4 py-2">
                    {editInfo?.id === child.id ? (
                      <Input
                        defaultValue={editInfo?.description}
                        onChange={(e) =>
                          handleChange("description", e.target.value)
                        }
                        onBlur={handleEditSave}
                      />
                    ) : (
                      child.description || ""
                    )}
                  </td>
                  <td className="border px-4 py-2">
                    {editInfo?.id === child.id ? (
                      <select
                        defaultValue={editInfo?.priority}
                        onChange={(e) =>
                          handleDropdownChange("priority", e.target.value)
                        }
                        onBlur={(e) => e.stopPropagation()}
                      >
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                      </select>
                    ) : (
                      child.priority || ""
                    )}
                  </td>
                  <td className="border px-4 py-2">
                    {editInfo?.id === child.id ? (
                      <Input
                        defaultValue={editInfo?.assignee}
                        onChange={(e) =>
                          handleChange("assignee", e.target.value)
                        }
                        onBlur={handleEditSave}
                      />
                    ) : (
                      child.assignee || ""
                    )}
                  </td>
                  <td className="border px-4 py-2">
                    {editInfo?.id === child.id ? (
                      <Input
                        type="date"
                        defaultValue={editInfo?.duedate}
                        onChange={(e) =>
                          handleChange("duedate", e.target.value)
                        }
                        onBlur={handleEditSave}
                      />
                    ) : (
                      child.duedate || ""
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
