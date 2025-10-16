import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/AffiliateLinksList.css";
import axios from "axios";
import Button from "@mui/material/Button";
import EditIcon from "@mui/icons-material/Edit";

import{
Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";


function AddAffiliateLink() {
  const [title, setTitle] = useState("");
  const [affiliateUrl, setAffiliateUrl] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const navigate = useNavigate();
  const[openDialog, setOpenDialog] = useState(false);
  const[open, setOpen] = useState(false);

  const formData = {
    title: title,
    affiliateUrl: affiliateUrl,
    imageUrl: imageUrl,
  };


  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form submission behavior
    if (!title || !affiliateUrl || !imageUrl) return;

   

    try {
      console.log("formData request :", formData);
      const response = await axios.post("/api/addItem", formData);
      console.log("POST request successful:", response.data);
      handndleSuccess()
      // Handle successful response (e.g., clear form, show success message)
    } catch (err) {
      console.error("Error making POST request:", err);
      handleError()
      // Handle errors (e.g., display error message)
    }
    
    
  };

  const handndleSuccess = () => {
    
    setOpenDialog(true);
  }

  const closeSuccessDialog = () => {
    setOpenDialog(false);
     navigate("/");

  }
  const handleError = () => {
    setOpen(true);
  }
  const closehandleError = () => {
 
    setOpen(false);
     navigate("/");
  
    
  }

  return (
    <>
      <div>
        <h2>Add Affiliate Link</h2>
        <form onSubmit={handleSubmit} className="affiliate-form">
          <div>
            <label>Title:</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="affiliate-input"
            />
          </div>
          <div>
            <label>Affiliate URL:</label>
            <input
              value={affiliateUrl}
              onChange={(e) => setAffiliateUrl(e.target.value)}
              required
              className="affiliate-input"
            />
          </div>
          <div>
            <label>Image URL:</label>
            <input
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              required
              className="affiliate-input"
            />
          </div>
          <button type="submit" className="affiliate-btn">
            Add Linkssss
          </button>
        </form>
      </div>



      <Dialog
        open={openDialog}
        onClose={closeSuccessDialog}
        aria-labelledby="delete-dialog-title"
        aria-describedby="delete-dialog-description"
      >
        <DialogTitle id="delete-dialog-title">Message</DialogTitle>
        <DialogContent>
          <DialogContentText id="delete-dialog-description">
            Item Added Successfully.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          
          <Button onClick={closeSuccessDialog} autoFocus color="error">
            OK
          </Button>
        </DialogActions>
      </Dialog>
    

   <Dialog
        open={open}
        onClose={handleError}
        aria-labelledby="delete-dialog-title"
        aria-describedby="delete-dialog-description"
      >
        <DialogTitle id="delete-dialog-title">Message</DialogTitle>
        <DialogContent>
          <DialogContentText id="delete-dialog-description">
            Error ------ occured
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={closehandleError} autoFocus color="error">
            OK
          </Button>
        </DialogActions>
      </Dialog>
    </>




  );

}
export default AddAffiliateLink;
