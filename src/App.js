import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./client/page/Home";
import Form from "./client/page/Form";
import Preview from "./client/page/preview";
import Portfolio from "./client/page/Portfolio";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/form" element={<Form/>} />
        <Route path="preview" element={<Preview/>}/>
        <Route path="/portfolio/:id" element={<Portfolio/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
