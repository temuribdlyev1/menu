import Logo  from "../assets/Logo.png"
import "./Compenents.css"
import btnLogo from "../assets/btnLogo.svg"

const HeaderCom = () => {
    return (
        <>
            <header>
                <div className="hh">

                <div className="menuLogo">
                    <img src={Logo} alt="" />
                </div>

                <div className="MENU">
                    <h1>MENU</h1>
                </div>

                <div className="btn">
                    <button>UZB</button>
                    <button><img src={btnLogo} alt="" />Savat</button>
                </div>
                </div>
            </header>
        </>
    )
}

export default HeaderCom;