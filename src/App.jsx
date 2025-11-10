
import React from 'react';
import Crud from './component/Crud.jsx';

const App = () => {
  return (
    <div>
      <Crud />
    </div>
  );
};

export default App;





// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import Home from "./pages/Home.jsx";
// import ProfilePage from "./pages/ProfilePage.jsx";
// import Productpage from "./pages/Productpage.jsx";
// import NotFound from "./pages/NotFound.jsx";


// const App = () => {
//   return (
//     <div>
//       <BrowserRouter>
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/profile" element={<ProfilePage />} />
//           <Route path="/product" element={<Productpage />} />
//           <Route path="*" element={<NotFound />} />
//         </Routes>
//       </BrowserRouter>

//     </div>
//   );
// };

// export default App;
