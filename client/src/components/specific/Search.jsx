import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  InputAdornment,
  List,
  Stack,
  TextField,
} from "@mui/material";
import { Search as SearchIcon } from "@mui/icons-material";
import UserItem from "../shared/UserItem";
import { sampleUsers } from "../../constants/sampleData";

const Search = () => {
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState(sampleUsers);
  const [isLoadingSendFriendRequest, setIsLoadingSendFriendRequest] = useState(false);

  const addFriendHandler = async (id) => {
    setIsLoadingSendFriendRequest(true);
    try {
      console.log(`Adding friend with ID: ${id}`);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
    } catch (error) {
      console.error("Error adding friend:", error);
    } finally {
      setIsLoadingSendFriendRequest(false);
    }
  };

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Dialog open>
      <Stack p="2rem" direction="column" width="25rem" spacing={2}>
        <DialogTitle textAlign="center">Find People</DialogTitle>
        <TextField
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          variant="outlined"
          size="small"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />
        <List>
          {filteredUsers.map((user) => (
            <UserItem
              user={user}
              key={user._id}
              handler={addFriendHandler}
              handlerIsLoading={isLoadingSendFriendRequest}
            />
          ))}
        </List>
      </Stack>
    </Dialog>
  );
};

export default Search;
