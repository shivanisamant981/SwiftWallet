
import { BrowserRouter, Route, Routes } from "react-router-dom";
import  {Signup}  from "./pages/Signup";
import  Signin  from "./pages/Signin";
import { Dashboard } from "./pages/Dashboard";
import { SendMoney } from "./pages/SendMoney";
import { PaymentStatus } from "./pages/PaymentStatus.jsx";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Signup />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/send" element={<SendMoney />} />
          <Route path="/paymentstatus" element={<PaymentStatus />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;


















//subheading

  {/* <h1 className= "bg-green-100">Hello</h1>
     <Button label="Submit" onClick={() => console.log("Submitted")}/> */}

 {/* <InputBox 
        label="Username" 
        placeholder="Enter your username" 
        onChange={(e) => setUsername(e.target.value)} 
      /> */}
{/* <Heading label="hello shivani"></Heading>
    */}

    // <Balance value="45"/>
  

 {/* <BottomWarning label="Dont have an account " buttonText="Create it"/> */}