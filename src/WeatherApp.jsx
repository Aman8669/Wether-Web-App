import SearchBox from "./SearchBox"
import InfoBox from "./InfoBox"
import { useState } from "react"

export default function WeatherApp(){
    const  [weatherInfo, setWetherInfo] = useState({
        city : "Delhi",
        feelsLike : 24.65,
        temp : 25.05,
        temp_min : 25.05,
        temp_max : 30.40,
        humidity : 47,
        weather : "Haze"
    });

    let updatedInfo = (newInfo) =>{
            setWetherInfo(newInfo);
    }
    return(
        <div style={{textAlign:"center"}}>
            <h2>Weathe app by delta</h2>
            <SearchBox updatedInfo={updatedInfo}/>
            <InfoBox info ={weatherInfo}/>
        </div>
    )
}