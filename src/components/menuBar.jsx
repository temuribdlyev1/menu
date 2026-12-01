import "./Compenents.css"
import { NavLink } from "react-router";

const menubar = [
  { id: 1, name: "Bar bo'limi", path: "/" },
  { id: 2, name: "Non va choy", path: "/non-choy" },
  { id: 3, name: "Salat", path: "/salat" },
  { id: 4, name: "Taomlar", path: "/taomlar" },
  { id: 5, name: "Disertlar", path: "/disertlar" },
  { id: 6, name: "Palov", path: "/palov" },
]

function MenuBar  () {
    
    return (
        <section className="menubar">
            <div className="mmbb">
                <div className="mm">
                {menubar.map((item) => (
                    <NavLink key={item.id} to={item.path} className="btnmm"
                        onClick={() => setActiveId(item.id)}
                    >
                        {item.name}
                    </NavLink>
                ))}
            </div>
            </div>
        </section>
    )
}

export default MenuBar;