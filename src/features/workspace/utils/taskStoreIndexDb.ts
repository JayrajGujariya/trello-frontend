// import type { ListState } from "../store/listSlice";
// import type { RootState } from "../store/store";
// import { openIndexedDB, retrieveData, storeData } from "./indexDb";

// export const getStore = async () => {
//   try {
//     const con = await openIndexedDB('taskStore','task');
//     const raw = await retrieveData(con, 'task', 1);
//     if (!raw) return undefined;
//     return {
//       listSlice: raw.listSlice ?? { list: [] },
//       formStateSlice: raw.formStateSlice ?? { state: false },
//     };
//   } catch (err) {
//     return undefined;
//   }
// };

// export const saveStore =async (state: RootState): Promise<void> => {
//   try {
//     const con = await openIndexedDB('taskStore','task');
//     await storeData<{
//       id:number,
//       listSlice: ListState;
//       formStateSlice: {
//         state: boolean;
//       };
//     }>(con, 'task', { 
//       id:1,
//       ...state 
//     })
//   } catch (err) {
//     console.error("Failed to save store:", err);
//   }
// };
