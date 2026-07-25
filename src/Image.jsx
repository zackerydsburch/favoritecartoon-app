import React from 'react';
export default function Image({ source, width }) {
  return (
    <img 
      src={source} 
      width={width} 
      alt="Character" 
      style={{ borderRadius: '50%', margin: '15px', border: '2px solid white' }}/>
  );
}