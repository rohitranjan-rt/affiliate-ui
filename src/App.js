import { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AffiliateLinksList from "./components/ItemList.js";
import AddAffiliateLink from "./components/AddItem.js";
import "./styles/AffiliateLinksList.css";
import axios from "axios";
import Layout from "./dashboard/Layout";
import UpdateItem from "./components/Update";
import DeleteItem from "./components/Delete";


export default function App() {

  const [affiliateLinks, setAffiliateLinks] = useState([]);
  useEffect(() => {
    axios
      .get("/api/getItems")
      .then((response) => {
        console.log("res -->", response.data);
        setAffiliateLinks(response.data);
      })
      .catch((error) => {
        console.log("err --> ", error);
        console.error(error);
      });
  }, []);

  let addLink = (link) => {
    setAffiliateLinks([...affiliateLinks, link]);
  };

  return (
    <Router>
      <Layout>
        <Routes>
          <Route 
          
            path="/"
            element={<AffiliateLinksList />}
          />
          
          <Route path="/add" element={<AddAffiliateLink addLink={addLink} />} />
          <Route
            path="/update"
            element={<UpdateItem addLink={affiliateLinks} />}
          />
          <Route
            path="/delete"
            element={<DeleteItem addLink={affiliateLinks} />}
          />
          {/* <Route
            path="/error"
            element={<ErrorItem addLink={affiliateLinks} />}
          /> */}
        </Routes>
      </Layout>
    </Router>
  );
}
