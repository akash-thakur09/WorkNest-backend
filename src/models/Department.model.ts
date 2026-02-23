import mongoose, { Schema, Document } from 'mongoose';

export interface IDepartment extends Document {
  name: string;
  headId?: mongoose.Types.ObjectId;
}

const DepartmentSchema = new Schema<IDepartment>(
  {
    name: {
      type: String,
      required: true,
      enum: ['Engineering', 'HR', 'Sales', 'Marketing', 'Finance', 'Admin'],
    },
    headId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  { timestamps: true }
);

DepartmentSchema.index({ name: 1 }, { unique: true });

export default mongoose.model<IDepartment>('Department', DepartmentSchema);
