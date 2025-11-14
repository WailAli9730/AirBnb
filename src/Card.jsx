import "./App.css";
import sta from "./assets/Star 1.png";

export default function Card(props) {
  const url = props.card.img;
  return (
    <div className="card">
      {props.card.spot == 0 ? (
        <div className="cardbud">Sold out</div>
      ) : (
        <div className="cardbud">Online</div>
      )}

      <img src={url} className="card-pic" />
      <div className="card-info">
        <img src={sta} className="star" />
        <p className="eval">
          {" "}
          Rating {props.cardrating}{" "}
          <span className="gray">
            ({props.card.visited}) . {props.card.country}
          </span>
        </p>
      </div>
      <p className="tit">{props.card.title}</p>
      <p className="price">
        <bold>From {props.card.price}</bold> / person
      </p>
    </div>
  );
}
