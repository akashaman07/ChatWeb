import mongoose, { Schema, model,Types} from "mongoose";

const schema = new Schema(
    {
        status: {
            type: String,
            default: "Pending",
            enum: ["pending", "accepted", "rejected"],
        },
        sender: {
            type: Types.ObjectId,
            ref:"User",
            require: true,
        }, 
        receiver: {
            type: Types.ObjectId,
            ref: "User",
            require: true,
        }
    }, 
    {
    timeseries: true,
});

export const Request = mongoose.models.Request || model("Request", schema);