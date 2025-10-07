import "../styles/AffiliateLinksList.css";

import DeleteItem from "./Delete";
import UpdateItem from "./Update";

function AffiliateLinkCard({ link }) {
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
        </div>

        
      </div>
    </>
  );
}

export default AffiliateLinkCard;
