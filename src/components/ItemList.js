import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "../styles/AffiliateLinksList.css";
import axios from "axios";
import AffiliateLinkCard from "./ItemCard";
import { Button } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";

function AffiliateLinksList({  }) {
  const navigate = useNavigate();

const [data, setData] = useState([]);
  useEffect(() => {
    axios
      .get("/api/getItems")
      .then((response) => {
        console.log("res -->", response.data);
        setData(response.data);
      })
      .catch((error) => {
        console.log("err --> ", error);
        console.error(error);
      });
  }, []);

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
        {data.length === 0 ? (
          <p>No affiliate links yet.</p>
        ) : (
          data.map((link, idx) => (
            <AffiliateLinkCard key={idx} link={link} />
          ))
        )}
      </div>
    </div>
  );
}

export default AffiliateLinksList;
