import mongoose from "mongoose";
import mongooseAggregatePaginate from "mongoose-aggregate-paginate-v2"

const videoSchema = new mongoose.Schema({
    videoFile : {
        type : String,     //Cloudnairy URL
        required : true,
    },
    thumbNail : {
        type : Stirng,  
        required : true,   //Cloudnairy URL
    },
    title : {
        type : String, 
        required : true,
    },
    description : {
        type : String,
    },
    duration : {
        type : Number,      //Cloudnairy URL
        required : true,
    },
    views : {
        type : Number,
        default : 0,
    },
    isPublished : {
        type : Boolean,
        deault : true,
    },
    owner : {
        type : Schema.Types.ObjectID,
        ref : "User",
    },

}, {timeStamps : true})


videoSchema.plugin(mongooseAggregatePaginate);
export const Video = mongoose.model("Video", videoSchema);