const mongoose = require("mongoose");

const connectionRequestSchema = new mongoose.Schema({
    fromUserId : {
        type: mongoose.Schema.Types.ObjectId,
        ref : "User",//link between both the schemas of user and request to tell the name in postman
        required: true,
    },
    toUserId:{
        type: mongoose.Schema.Types.ObjectId,
        required: true,
    },
    status:{
        type : String,
        required: true,
        enum : {
            values : ["ignored", "interested", "accepted", "rejected"],
            message: `{VALUE} is of incorrect status type`
        },
    },
},
{
    timestamps: true,
}
);

// connectionRequestSchema.index({fromUserId:1, toUserId:1});

// connectionRequestSchema.pre("save", function(next){
//     const connectionRequest = this;
//     if(connectionRequest.fromUserId.equals(connectionRequest.toUserId)){
//         throw new Error("Cannot send connection request to yourself!");
//     }
//     next();
// });

const ConnectionRequestModel = new mongoose.model(
    "connectionRequestSchema",
    connectionRequestSchema,
);

module.exports = ConnectionRequestModel;