import { Menu } from "@mui/material";
import React from "react";

const FileMenu = ({ anchoreE1 }) => {
  return (
    <Menu anchorEl={anchoreE1} open={false}>
      <div
        style={{
          width: "10rem",
        }}
      >
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ut
        exercitationem error possimus culpa veritatis ab quod asperiores non
        tenetur doloremque.
      </div>
    </Menu>
  );
};

export default FileMenu;
