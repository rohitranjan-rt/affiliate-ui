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

  const [openError, setOpenError] = useState(false);
  const [openSucess, setOpenSucess] = useState(false);

  console.log("link from delete", link);

  // after delete dialog
  const handleOpenDialog = () => {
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
      console.log("DELETE request successful:", response.data);
      handleCloseDialog();
      openSucessDialog();
    } catch (error) {
      console.error("Error making DELETE request:", error);
      handleCloseDialog();
      openErrorDialog();
    }
  };

  const openErrorDialog = () => {
    setOpenError(true);
  };
  const closeErrorDialog = () => {
    setOpenError(false);
    navigate("/");
  };
  const openSucessDialog = () => {
    setOpenSucess(true);
  };
  const closeSucessDialog = () => {
    setOpenSucess(false);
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
            Deleteeee
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={openError}
        onClose={openErrorDialog}
        aria-labelledby="delete-dialog-title"
        aria-describedby="delete-dialog-description"
      >
        <DialogTitle id="delete-dialog-title">Error Message</DialogTitle>
        <DialogContent>
          <DialogContentText id="delete-dialog-description">
            An error occurred while deleting the item.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={closeErrorDialog} autoFocus color="error">
            OK
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={openSucess}
        onClose={openSucessDialog}
        aria-labelledby="delete-dialog-title"
        aria-describedby="delete-dialog-description"
      >
        <DialogTitle id="delete-dialog-title">Sucess Message</DialogTitle>
        <DialogContent>
          <DialogContentText id="delete-dialog-description">
            Deleted Sucessfully.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={closeSucessDialog} autoFocus color="error">
            OK
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default DeleteItem;
