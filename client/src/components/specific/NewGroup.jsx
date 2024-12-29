import {
  Button,
  Dialog,
  DialogTitle,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import React, { useState } from "react";
import { sampleUsers } from "../../constants/sampleData";
import UserItem from "../shared/UserItem";

const NewGroup = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(true); // Use state to control the dialog's visibility
  const [isLoadingSendFriendRequest, setIsLoadingSendFriendRequest] = useState(false); // Define loading state for sending requests

  // Handler for selecting a member (e.g., adding to the group)
  const selectMemberHandler = (userId) => {
    console.log("Selected user ID:", userId);
  };

  // Handler for canceling the dialog
  const cancelHandler = () => {
    setIsDialogOpen(false);
  };

  // Handler for creating the group (e.g., saving the group)
  const createGroupHandler = () => {
    console.log("Group created!");
    setIsDialogOpen(false); // Close dialog after creating the group
  };

  return (
    <Dialog open={isDialogOpen}>
      <Stack p={{ xs: "1rem", sm: "2rem" }}  direction="column" width="25rem" spacing={2}>
        <DialogTitle>New Group</DialogTitle>

        <TextField label="Group Name" fullWidth margin="normal" />

        <Typography>Members</Typography>

        <Stack>
          {sampleUsers.map((i) => (
            <UserItem
              user={i}
              key={i._id}
              handler={selectMemberHandler}
              handlerIsLoading={isLoadingSendFriendRequest}
            />
          ))}
        </Stack>

        <Stack direction={"row"} spacing={2} justifyContent="flex-end">
          <Button variant="text" color="error" onClick={cancelHandler}>
            Cancel
          </Button>
          <Button variant="contained" onClick={createGroupHandler}>
            Create
          </Button>
        </Stack>
      </Stack>
    </Dialog>
  );
};

export default NewGroup;
