import React from 'react'
import {
  Dialog,
  DialogTitle,
  InputAdornment,
  List,
  Stack,
  TextField,
} from "@mui/material";

const Notifications = () => {
  return (
    <Dialog open>
      <Stack p={{xs: "irem", sm:"2rem"}} maxWidth={"25rem"}>
        <DialogTitle>Notification</DialogTitle>
      </Stack>
    </Dialog>
  )
}

export default Notifications