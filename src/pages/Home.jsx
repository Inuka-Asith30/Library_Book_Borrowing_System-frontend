import Mainbody from "../components/Mainbody";
import Navbar from "../components/Navbar";

function Home(){
    return(
        <>
        <div className="containter">

            <div className="row">
                <Navbar/>
            </div>


            <div className="row">
                <Mainbody/>
            </div>


        </div>
        </>
    )
}
export default Home;