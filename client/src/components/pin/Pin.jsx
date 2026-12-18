import { Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "./pin.scss";
import "leaflet/dist/leaflet.css";
import { Link } from "react-router-dom";

const blueIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

function Pin({ item }) {
  return (
    <Marker position={[item.latitude, item.longitude]} icon={blueIcon}>
      <Popup>
        <div className="popupContainer">
          <img src={item.images?.[0] || "/no-image.png"} alt={item.title} />
          <div className="textContainer">
            <Link to={`/post/${item.id}`}>{item.title}</Link>
            <span>{item.bedroom} bedroom</span>
            <b>$ {item.price}</b>
          </div>
        </div>
      </Popup>
    </Marker>
  );
}

export default Pin;
