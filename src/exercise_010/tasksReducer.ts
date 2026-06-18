import type { Task } from "./TaskClass.ts";

export function tasksReducer(state: Task[], action: any) {
    switch (action.type) {
        case "add":
            return [
                ...state,
                action.payload,
            ]
        case "change":
            return state.map((t) => {
                if (t.id !== action.payload.id) {
                    return t;
                }
                return action.payload;
            })
        case "delete":
            return state.filter((t) => {
                return t.id !== action.payload.id
            })
        case "delete_all":
            return [];
        case "all_done":
            return [...state.map(t => ({ ...t, done: true }))]
        case "all_pending":
            return [...state.map(t => ({ ...t, done: false }))]
        default:
            throw new Error("Invalid action");
    }
}