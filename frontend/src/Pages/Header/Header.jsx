import './Header.css'

function Header() {
    return (
        <div className="navbar">
            <a href = "#"><button className="fancy-btn">Home</button></a>
            <a href = "#"><button className="fancy-btn">Gallery</button></a>
            <a href = "#"><button className="fancy-btn">Files</button></a>
            <a href = "#"><button className="fancy-btn">ABC</button></a>
            <a href = "#"><button className="fancy-btn">Personality</button></a>
        </div>
    );
}

export default Header;