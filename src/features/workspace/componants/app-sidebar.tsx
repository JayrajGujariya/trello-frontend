import { Home, LayoutDashboard, LogOut, Download } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

import { useNavigate } from "react-router";
import { CSVLink } from "react-csv";
import { axiosInstance } from "@/api";
import { useQuery } from "@tanstack/react-query";
import type { Task } from "../Types";

export function AppSidebar() {
  const navigate = useNavigate();

  const { data } = useQuery({
    queryKey: ["taskdata"],
    queryFn: async () => {
      let result = await axiosInstance.get("/status");
      return result.data;
    },
  });
  const listItems:{
    id:number,
    title:string,
    userId:number,
    task:Task[]
  }[]= data || [];

  const csvData = listItems.flatMap(
    (list) =>
      list.task?.map((child) => ({
        taskId:child.id,
        status: list.title,
        title: child.title,
        description: child.description,
        priority: child.priority,
        assignee: child.assignee,
        duedate: child.duedate,
      })) || []
  );


  const handleLogout = async () => {
    try {
      const result = await axiosInstance.get("/auth/logout");
      if (result.request.status == 200) navigate("/auth");
    } catch (error: any) {
      alert(error?.response?.data?.message);
      navigate("/");
    }
  };

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Task Management</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <a href="" className="flex items-center gap-2">
                    <Home />
                    <span>Home</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <a href="/workspace" className="flex items-center gap-2">
                    <LayoutDashboard />
                    <span>Workspace</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton asChild> 
              <CSVLink
                    data={csvData}
                    filename={
                      "task_data_" +
                      new Date().toLocaleDateString().toLocaleString() +
                      ".csv"
                    }
                    className="flex items-center gap-2 w-full"
                  >
              <Download />
              <span>Export File</span>
              </CSVLink>
              </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 w-full text-left"
                  >
                    <LogOut />
                    <span>Logout</span>
                  </button>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}


