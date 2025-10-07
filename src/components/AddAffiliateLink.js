import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/AffiliateLinksList.css";
import axios from "axios";

function AddAffiliateLink({}) {
  const [title, setTitle] = useState("");
  const [affiliateUrl, setAffiliateUrl] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const navigate = useNavigate();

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
      // Handle successful response (e.g., clear form, show success message)
    } catch (error) {
      console.error("Error making POST request:", error);
      // Handle errors (e.g., display error message)
    }
    navigate("/");
  };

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
            Add Link
          </button>
        </form>
      </div>
    </>
  );
}

export default AddAffiliateLink;
