export const getOtherMember = (members, userId)=>
    members.find((member) => members._id.toString() !== userId.toString());