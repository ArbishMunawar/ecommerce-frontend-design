import { Outlet } from "react-router-dom";
import Navbar from "./ui/components/common/Navbar";
import Footer from "./ui/components/common/Footer";
function App() {
  return (
    <>
      <div className="layout ">
        {/* <h1 className="">Test</h1> */}
      <Navbar className="max-w-[1180px]"/>
      <main >
      <Outlet />
      </main>
      <Footer/>
      </div>
    </>
  );
}

export default App;