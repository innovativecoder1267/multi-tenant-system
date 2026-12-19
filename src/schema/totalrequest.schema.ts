import mongoose, {
  Schema,
  Document,
} from "mongoose";

export interface AnalyticsDocument
  extends Document {

  workspaceId:
    mongoose.Types.ObjectId;

  totalRequests: number;
}

const AnalyticsSchema =
  new Schema<AnalyticsDocument>(
    {
      workspaceId: {
        type: Schema.Types.ObjectId,
        ref: "Workspace",
        required: true,
      },
      totalRequests: {
        type: Number,
        default: 0,
      },
    },
    {
      timestamps: true,
    }
  );

export const Analytics =
  mongoose.models.Analytics ||

  mongoose.model<AnalyticsDocument>(
    "Analytics",
    AnalyticsSchema
  );