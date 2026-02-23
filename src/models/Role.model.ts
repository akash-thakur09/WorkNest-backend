import mongoose, { Schema, Document } from 'mongoose';

export interface IRole extends Document {
  name: string;
  description?: string;
}

const RoleSchema = new Schema<IRole>(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    description: {
      type: String,
    },
  },
  { timestamps: true }
);

RoleSchema.index({ name: 1 }, { unique: true });

const RoleModel = mongoose.model<IRole>('Role', RoleSchema);
export default RoleModel;
