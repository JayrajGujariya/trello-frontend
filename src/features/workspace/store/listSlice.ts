// import { createSlice } from "@reduxjs/toolkit";
// import type { PayloadAction } from "@reduxjs/toolkit";
// import type { TaskItem } from "../Types";

// export type StatusItem = {
//   id: number;
//   title: string;
//   children: TaskItem[];
// };

// export type ListState = {
//   list: StatusItem[];
// };

// // Helper function to create a blank task with only required fields
// const createTask = (
//   id: number,
//   title: string,
//   parentId: number | undefined
// ): TaskItem => ({
//   id,
//   title,
//   parentId,
//   priority: "Low",
//   assignee: "",
//   duedate: "",
//   description: "",
// });

// // Initial State
// const initialState: ListState = {
//   list: [
//     {
//       id: 0.7808172304304578,
//       title: "To Do",
//       children: [
//         createTask(0.5225767964994139, "drag and drop", 0.7808172304304578),
//         createTask(0.44442873292531326, "drag", 0.7808172304304578),
//         createTask(0.11181150778126081, "drop", 0.7808172304304578),
//       ],
//     },
//     {
//       id: 0.3278182605995157,
//       title: "In Progress",
//       children: [
//         createTask(0.7706770487467973, "drag_and_drop", 0.3278182605995157),
//       ],
//     },
//     {
//       id: 0.6042403050950228,
//       title: "Review",
//       children: [
//         createTask(0.8247402957476332, "css", 0.6042403050950228),
//         createTask(0.22224082730454664, "tailwind", 0.6042403050950228),
//       ],
//     },
//     {
//       id: 0.43423135877894525,
//       title: "Done",
//       children: [
//         createTask(0.9692420793837871, "login", 0.43423135877894525),
//         createTask(0.5963304604825631, "auth", 0.43423135877894525),
//       ],
//     },
//   ],
// };

// // Slice
// const listSlice = createSlice({
//   name: "listSlice",
//   initialState,
//   reducers: {
//     addList: (state, action: PayloadAction<StatusItem>) => {
//       state.list.push(action.payload);
//     },

//     addCard: (state, action: PayloadAction<TaskItem>) => {
//       const parent = state.list.find(
//         (item) => item.id === action.payload.parentId
//       );
//       if (parent) {
//         parent.children.push(action.payload);
//       }
//     },

//     updateCardTitle: (
//       state,
//       action: PayloadAction<{
//         clientY: number;
//         cardHeight: number;
//         to_title_id: number;
//         from_children_id: number;
//       }>
//     ) => {
//       const insert_at =
//       Math.floor(action.payload.clientY / action.payload.cardHeight) - 5;
//       const { to_title_id, from_children_id } = action.payload;

//       let taskToMove: TaskItem | undefined;
//       // Remove task from original list
//       for (const column of state.list) {
//         const index = column.children.findIndex(
//           (child) => child.id === from_children_id
//         );
//         if (index !== -1) {
//           taskToMove = column.children[index];
//           column.children.splice(index, 1);
//           break;
//         }
//       }
//       // Insert into target column
//       if (taskToMove) {
//         const targetColumn = state.list.find((item) => item.id === to_title_id);
//         if (targetColumn) {
//           targetColumn.children.splice(
//             Math.max(0, Math.min(insert_at, targetColumn.children.length)),
//             0,
//             {
//               ...taskToMove,
//               parentId: to_title_id,
//             }
//           );
//         }
//       }
//     },

//     submitFormData: (
//       state,
//       action: PayloadAction<{
//         title: string;
//         description: string;
//         status: string;
//         priority: string;
//         assignee: string;
//         duedate: string;
//       }>
//     ) => {
//       const { title, description, status, priority, assignee, duedate } =
//         action.payload;
//       const statusItem = state.list.find((item) => item.title === status);
//       const newTask: TaskItem = {
//         id: Math.random(),
//         title,
//         parentId: statusItem ? statusItem.id : Math.random(),
//         priority,
//         assignee,
//         duedate,
//         description,
//       };
//       if (statusItem) {
//         statusItem.children.push(newTask);
//       } else {
//         console.warn("Status does not exist:", status);
//       }
//     },

//     editFormData: (
//       state,
//       action: PayloadAction<{
//         title: string;
//         description: string;
//         status: string;
//         priority: string;
//         assignee: string;
//         duedate: string;
//         editInfo?: { id: number; parentId: number };
//       }>
//     ) => {
//       let index = 0;
//       const {
//         title,
//         description,
//         status,
//         priority,
//         assignee,
//         duedate,
//         editInfo,
//       } = action.payload;

//       state.list.forEach((item) => {
//         if (item.id === editInfo!.parentId) {
//           item.children.map((child, ind) => {
//             if (child.id == editInfo!.id) {
//               index = ind;
//             }
//           });
//           item.children = item.children.filter(
//             (child) => child.id !== editInfo!.id
//           );
//         }
//       });

//       const target = state.list.find((item) => item.title === status);
//       if (target) {
//         target.children.splice(index, 0, {
//           id: Math.random(),
//           title,
//           parentId: target.id,
//           priority,
//           assignee,
//           duedate,
//           description,
//         });
//       }
//     },
//     editTableFormData: (
//       state,
//       action: PayloadAction<{
//         id?: number;
//         title?: string;
//         status?: string;
//         parentId?: number;
//         priority?: string;
//         assignee?: string;
//         duedate?: string;
//         description?: string;
//       }>
//     ) => {
//       const {
//         id,
//         parentId,
//         title,
//         priority,
//         assignee,
//         duedate,
//         description,
//         status,
//       } = action.payload;

//       const target = state.list.find((item) => item.title == status);
//       let index = 0;
//       // Add updated task to the correct column
//       if (target) {
//         state.list.forEach((item) => {
//           if (item.id == parentId) {
//             item.children.map((child, ind) => {
//               if (child.id == id) {
//                 index = ind;
//               }
//             });
//             item.children = item.children.filter((child) => child.id !== id);
//           }
//         });

//         target.children.splice(index, 0, {
//           id: id || 0,
//           title: title || "",
//           parentId: target.id || 0,
//           priority: priority || "",
//           assignee: assignee || "",
//           duedate: duedate || "",
//           description: description || "",
//         });
//       } else {
//         alert("please select status");
//       }
//     },
//     deleteCardItem: (
//       state,
//       action: PayloadAction<{
//         id?: number;
//         title?: string;
//         parentId?: number;
//       }>
//     ) => {
//       const { id } = action.payload;
//       state.list.map((status) => {
//         status.children = status.children.filter((item) => item.id !== id);
//       });
//     },
//   },
// });

// export const {
//   addList,
//   addCard,
//   updateCardTitle,
//   submitFormData,
//   editFormData,
//   editTableFormData,
//   deleteCardItem,
// } = listSlice.actions;
// export default listSlice.reducer;
