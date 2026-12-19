import React from 'react';
import Section1 from './components/section1/section1';
import Section2 from './components/section2/section2';

const App = () => {
  const users = [
    {
      img:'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', 
      intro:'', 
      color:'pink',
      tag:'Satisfied'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', 
      intro:'',
      color:'lightseagreen' ,
      tag:'underserved'
    },
    {
      img:'https://images.unsplash.com/photo-1507206130118-b5907f817163?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', 
      intro:'', 
      color:'lightcoral',
      tag:'underbanked'
    },
    {
      img:'https://images.unsplash.com/photo-1635766854982-fc151c6e9278?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', 
      intro:'',
      color:'blue', 
      tag:'Satisfied'
    },

  ]
  return (
    <div>
      <Section1 users={users} />
      <Section2 />
    </div>
  );
}

export default App;
