import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import "./App.css";
import { useState } from 'react';

export default function SearchBox({updatedInfo}){
    let [city, setCity] = useState("");
    let [error, setError] = useState(false);
    const API = "https://api.openweathermap.org/data/2.5/weather?";
    const API_KEY = "f47e7c081776bcd446a996eb6a2b9506";
    

    let handleInput = (event) =>{
        setCity(event.target.value);
        
    }

    let getWhetherInfo = async()=>{
        try{
        let response = await fetch(`${API}q=${city}&limit=1000&appid=${API_KEY}&units=metric`);
        let JsonResponse = await response.json();
        // console.log(JsonResponse);
        let result = {
            city : city,
            temp : JsonResponse.main.temp,
            maxTemp :JsonResponse.main.temp_max,
            minTemp : JsonResponse.main.temp_min,
            humidity : JsonResponse.main.humidity, 
            weather : JsonResponse.weather[0].description,
        }
        console.log(result);
        return result;
    }catch(err){
        throw err;
    }
    }

    
    let handleSubmit = async (evnt)=>{
    try{
        evnt.preventDefault();
        console.log(city);
        setCity("");
        let newInfo = await getWhetherInfo();
        updatedInfo(newInfo);
    

    }catch(err){
        setError(true);
    
    }
}
    return (
        <div className="SearchBox">
            
        <form onSubmit={handleSubmit}>
        <TextField id="city" label="Search City" variant="outlined" value={city} onChange={handleInput} required/>
        <br></br><br></br>
        <Button variant="contained" type='submit' >Search</Button>
        
        </form>
         {error &&  <p style ={{color:"red"}}>No such place exist</p>} 
        </div>
    )
}