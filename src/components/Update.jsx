import EditIcon from "@mui/icons-material/Edit";
import {
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
} from "@mui/material";
import Button from "@mui/material/Button";
import React, { useState } from "react";
import "../styles/AffiliateLinksList.css";

import TextField from "@mui/material/TextField";
import { useNavigate } from "react-router-dom";
import { updateService, UpdateSvc } from '../service/service';



function UpdateItem(link) {
    console.log("link in update", link)
   const navigate = useNavigate();
    //update
    const [title, setTitle] = useState("");
    const [affiliateUrl, setAffiliateUrl] = useState("");
    const [imageUrl, setImageUrl] = useState("");
    const [id, setId] = useState("");

    const formData = {
        title: title,
        affiliateUrl: affiliateUrl,
        imageUrl: imageUrl,
    };


    const [updateOpen, setUpdateOpen] = useState(false);


    const handleClickOpenUpdate = () => {
        console.log('link in items title', link.children)
        setId(link.children.id);
        setTitle(link.children.title);
        setImageUrl(link.children.imageUrl);
        setAffiliateUrl(link.children.affiliateUrl);
        setUpdateOpen(true);
    };

    const handleUpdateClose = () => {
        setUpdateOpen(false);
    };

    // UPDATE here

    const handleUpdate = async (e) => {
        console.log("request to update : ", formData);
        e.preventDefault();
        try {
        UpdateSvc(id, formData)
        navigate("/");
            // setItem(response.data); // Update local state with the new data
            // console.log("Item updated successfully:", response.data);
            handleUpdateClose();
        } catch (error) {
            console.error("Error updating item:", error);
        }
        
    };

    return (
        <>

        {/* <div>ads */}
            <React.Fragment>
                <Button
                    variant="outlined"
                    startIcon={<EditIcon />}
                    onClick={handleClickOpenUpdate} >
                    Updates
                </Button>
                <Dialog open={updateOpen}  onClose={handleUpdateClose}>
                    <DialogTitle>Update Items</DialogTitle>
                    <DialogContent>
                        <DialogContentText>Add below items to update.</DialogContentText>
                        <form onSubmit={handleUpdate} id="subscription-form">
                            <TextField
                                autoFocus
                                required
                                margin="dense"
                                id="title"
                                name="title"
                                label="Title"
                                value={title}
                                onChange={(event) => {
                                    setTitle(event.target.value);
                                }}
                                type="text"
                                fullWidth
                                variant="standard"
                            />
                            <TextField
                                required
                                margin="dense"
                                id="affiliateUrl"
                                name="affiliateUrl"
                                label="Affiliate Url"
                                value={affiliateUrl}
                                onChange={(event) => {
                                    setAffiliateUrl(event.target.value);
                                }}
                                type="text"
                                fullWidth
                                variant="standard"
                            />
                            <TextField
                                required
                                margin="dense"
                                id="imageUrl"
                                name="imageUrl"
                                label="Image url"
                                value={imageUrl}
                                onChange={(event) => {
                                    setImageUrl(event.target.value);
                                }}
                                type="text"
                                fullWidth
                                variant="standard"
                            />
                        </form>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={handleUpdateClose}>Cancel</Button>
                        <Button type="submit" form="subscription-form">
                            Update Now
                        </Button>
                    </DialogActions>
                </Dialog>
            </React.Fragment>
            {/* </div> */}
        </>
    );
}

export default UpdateItem;
