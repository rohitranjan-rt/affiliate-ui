import { useState } from "react";
import "../styles/AffiliateLinksList.css";
import Button from "@mui/material/Button";
import DeleteIcon from "@mui/icons-material/Delete";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";

function DeleteItem(link) {
  //delete

  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [itemIdToDelete, setItemIdToDelete] = useState([]);

  console.log("link from delete", link);

  // after delete dialog
  const handleOpenDialog = () => {
    console.log("link from delete", link);
    console.log("link from delete", link.children);
    setItemIdToDelete(link.children.id);
    setOpen(true);
  };
  const handleCloseDialog = () => {
    setOpen(false);
    setItemIdToDelete(null); // Clear the ID after closing
  };

  const handleDeleteClick = async () => {
    try {
      console.log("id request to delete : ", itemIdToDelete);
      const response = await axios.delete(
        `/api/deleteItem?id=${itemIdToDelete}`
      );
      handleCloseDialog();
      console.log("DELETE request successful:", response.data);
      navigate("/");
    } catch (error) {
      console.error("Error making DELETE request:", error);
    }
  };

  return (
    <>
      <Button
        variant="outlined"
        startIcon={<DeleteIcon />}
        onClick={() => handleOpenDialog()}
      >
        Deletes
      </Button>

      <Dialog
        open={open}
        onClose={handleCloseDialog}
        aria-labelledby="delete-dialog-title"
        aria-describedby="delete-dialog-description"
      >
        <DialogTitle id="delete-dialog-title">Confirm Deletion</DialogTitle>
        <DialogContent>
          <DialogContentText id="delete-dialog-description">
            Are you sure you want to delete this item? This action cannot be
            undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button onClick={handleDeleteClick} autoFocus color="error">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default DeleteItem;
