import Card from "./Card";
import "./App.css"
import data from "./data";
export  default function CardCon(){

    return(
       
        <div className="card-con"> 
        {data.map((card)=>{
            return(
                <div>
                 <Card card={card}/>
            </div> )
        })}
        </div>


    )
}