import { Schema, Document } from "mongoose";
import mongoose from "mongoose";

export interface User extends Document {
    username: string;
    email: string;
    isActive: boolean;
}

const userSchema = new Schema(
    {
        username: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        isActive: { type: Boolean, default: true }
    },
    {
        timestamps: true
    }
);

const User = mongoose.model<User>("User", userSchema);

export default User;