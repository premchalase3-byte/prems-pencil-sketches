import mongoose, {
  Schema,
  type InferSchemaType,
  type Model,
} from "mongoose";

const learnerProgressSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    tutorialSlug: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },

    completedSteps: {
      type: [Number],
      default: [],
    },

    isComplete: {
      type: Boolean,
      default: false,
    },

    startedAt: {
      type: Date,
      default: Date.now,
    },

    completedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

learnerProgressSchema.index(
  { userId: 1, tutorialSlug: 1 },
  { unique: true }
);

export type LearnerProgressDocument = InferSchemaType<
  typeof learnerProgressSchema
>;

const LearnerProgress: Model<LearnerProgressDocument> =
  (mongoose.models.LearnerProgress as Model<LearnerProgressDocument>) ??
  mongoose.model<LearnerProgressDocument>(
    "LearnerProgress",
    learnerProgressSchema
  );

export default LearnerProgress;
