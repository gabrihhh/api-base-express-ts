import { Schema, model, Document } from "mongoose";

export interface IUser extends Document {
  login: string;
  password: string;
}

const UserSchema = new Schema<IUser>(
  {
    login: { type: String, required: true, unique: true },
    password: { type: String, required: true }
  },
  { collection: "users", timestamps: true }
);

export default model<IUser>("User", UserSchema);
