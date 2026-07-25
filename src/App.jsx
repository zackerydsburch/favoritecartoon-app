import React from 'react';
import Image from './Image';
import Numbuh_1 from './assets/Numbuh_1.webp';
import Numbuh_2 from './assets/Numbuh_2.webp';
import Numbuh_3 from './assets/Numbuh_3.webp';
import Numbuh_4 from './assets/Numbuh_4.webp';
export default function App() {
  return (
    <div style={{ backgroundColor: '#282c34', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', color: 'white', padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Codename: Kids Next Door</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', maxWidth: '600px' }}>
        <Image source={Numbuh_1} width="200px"/>
        <Image source={Numbuh_2} width="200px"/>
        <Image source={Numbuh_3} width="200px"/>
        <Image source={Numbuh_4} width="200px"/>
      </div>
    </div>
  );
}