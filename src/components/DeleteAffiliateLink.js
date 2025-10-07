import React, { useState } from 'react';
import Button from '@mui/material/Button';
import DeleteIcon from '@mui/icons-material/Delete';

function DeleteAffiliateLink() {
  const [items, setItems] = useState([
    
  ]);

  const handleDeleteClick = (id) => {
    const updatedItems = items.filter((item) => item.id !== id);
    setItems(updatedItems);
  };

  return (
    <div>
      {items.map((item) => (
        <div key={item.id}>
          {item.text}
          <Button variant="outlined" startIcon={<DeleteIcon />} onClick={() => handleDeleteClick(item.id)}>Delete</Button>
        </div>
      ))}
    </div>
  );
}

export default DeleteAffiliateLink;