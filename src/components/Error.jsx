// import { useEffect, useState } from "react";
// import "../styles/AffiliateLinksList.css";
// import Button from "@mui/material/Button";
// import ErrorIcon from "@mui/icons-material/Error";
// import axios from "axios";

// import { useNavigate } from "react-router-dom";
// import {
//   Dialog,
//   DialogActions,
//   DialogContent,
//   DialogContentText,
//   DialogTitle,
// } from "@mui/material";

// function  ErrorItem(link) {
//   //delete

//   const navigate = useNavigate();
//   const [open, setOpen] = useState(false);
//   const [itemIdToError, setItemIdToError] = useState([]);

//   console.log("link from error", link);

//    useEffect(() => {
// setOpen(true);
//       }, []);

//   const handleOpenDialog = () => {
//     console.log("link from error", link);
//     console.log("link from error", link.children);
//     // setItemIdToError(link.children.id);
//     setOpen(true);
//   };
//   const handleCloseDialog = () => {
//     setOpen(false);
//     // setItemIdToError(null); // Clear the ID after closing
//   };

//   const handleErrorClick = async () => {
//     handleCloseDialog();
//     navigate("/")
//     // try {
//     //   console.log("id request to error : ", itemIdToError);
//     //   const response = await axios.error(
//     //     `/api/errorItem?id=${itemIdToError}`
//     //   );
//     //   handleCloseDialog();
//     //   console.log("Error request successful:", response.data);
//     //   navigate("/");
//     // } catch (error) {
//     //   console.error("Error making ERROR request:", error);
//     //    navigate("/");

//     //    handleCloseDialog();
       
//     // }
//   };

//   return (
//     <>
//       {/* <Button
//         variant="outlined"
//         startIcon={<ErrorIcon />}
//         onClick={() => handleOpenDialog()}
//       >
//         Error
//       </Button> */}

//       <Dialog
//         open={open}
//         onClose={handleCloseDialog}
//         aria-labelledby="error-dialog-title"
//         aria-describedby="error-dialog-description"
//       >
//         <DialogTitle id="error-dialog-title">Error coming</DialogTitle>
//         <DialogContent>
//           <DialogContentText id="error-dialog-description">
//             This is Error.
//           </DialogContentText>
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={handleCloseDialog}>Cancel</Button>
//           <Button onClick={handleErrorClick} autoFocus color="error">
//             OK
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </>
//   );
// }

// export default ErrorItem;
