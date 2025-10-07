import { useNavigate } from "react-router-dom";
import "../styles/AffiliateLinksList.css";
import AffiliateLinkCard from "./AffiliateLinkCard";
import { Button } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";

function AffiliateLinksList({ affiliateLinks }) {
  const navigate = useNavigate();
  const adds = () => {
    navigate("/add");
  };

  return (
    <div>
      <div></div>
      <Button variant="outlined" startIcon={<EditIcon />} onClick={adds}>
        ADDs
      </Button>

      <div className="affiliate-flex">
        {affiliateLinks.length === 0 ? (
          <p>No affiliate links yet.</p>
        ) : (
          affiliateLinks.map((link, idx) => (
            <AffiliateLinkCard key={idx} link={link} />
          ))
        )}
      </div>
    </div>
  );
}

export default AffiliateLinksList;
