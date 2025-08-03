// export interface listiteminterface {
//   id?: number;
//   title?: string;
//   children?: {
//     id?: number;
//     title?: string;
//     parentId?: number;
//     priority?: string;
//     assignee?: string;
//     duedate?: string;
//     description?: string;
//   }[];
// }

// export interface submitDataInterface {
//   title: string;
//   description: string;
//   status: string;
//   priority:string;
//   assignee: string;
//   duedate: string;
//   editInfo? : {
//     id: number;
//     parentId: number;
//     title: string;
// }
// }


export type Task={
  id?: number;
  title?: string;
  status?: string;
  assignee?: string;
  duedate?: string;
  description?: string;
  priority?: string;
  parentId?:number| undefined;
}