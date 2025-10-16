import "../styles/AffiliateLinksList.css";

import DeleteItem from "./Delete";
import UpdateItem from "./Update";
// import ErrorItem from "./Error.jsx";

function AffiliateLinkCard({ link }){
// setShowSuccess(true){}
   // setItemName(''); // Clear the input field
    // Optionally, hide the success message after a few seconds
    //setTimeout(() => {
     // setShowSuccess(false);
      //}, 3000);
  
 
  

  return (
    <>
      <div className="affiliate-card">
        <a href={link.affiliateUrl} target="_blank" rel="noopener noreferrer">
          <img
            src={link.imageUrl}
            alt={link.title}
            className="affiliate-image"
          />
          <h3 className="affiliate-title">{link.title}</h3>
        </a>
        <div>
          <DeleteItem link={"/delete"}>{link}</DeleteItem>
          <UpdateItem link={"/update"}>{link}</UpdateItem>
          {/* <ErrorItem link={"/error"}>{link}</ErrorItem> */}
        </div>

        
      </div>
    </>
  );
}

export default AffiliateLinkCard;
