import mongoose, {Schema, Document, Types} from "mongoose";
import { User } from "./user";

export interface Task extends Document {
    title: string;
    description: string;
    completed: boolean;
    dueDate: Date;
    author: User;
    edited: boolean;
}

const taskSchema = new Schema(
    {
        title: {type: String, required: true},
        description: {type: String, required: true},
        completed: {type: Boolean, default: false},
        dueDate: {type: Date, required: true},
        author: {type: Schema.Types.ObjectId, ref: "User", required: true},
        edited: {type: Boolean, default: false}
    },
    {
    timestamps: true
    }
);

const Task = mongoose.model<Task>("Task", taskSchema);

export default Task;