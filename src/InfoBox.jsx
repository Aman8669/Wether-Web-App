import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";


export default function InfoBox({info}){
    const INIT_URL = "https://images.unsplash.com/photo-1673191898695-8252d409d82c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    
    const COLD_URL = "https://images.unsplash.com/photo-1612119276551-be9efb8ea36a?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const HOT_URL = "https://media.istockphoto.com/id/824800468/photo/sun-on-blue-sky-with-clouds.webp?a=1&b=1&s=612x612&w=0&k=20&c=Slo8PLbmJmONDCBRazEkAwLj1LEqLb8AGmG82uyW0uI=";
    const RAIN_URL = "https://media.istockphoto.com/id/1407844890/photo/transparent-umbrella-under-heavy-rain-against-water-drops-splash-background-rainy-weather.jpg?s=1024x1024&w=is&k=20&c=leZY3Bg2jCOuWBqizzsRWGPk-bldD-r4_LGkOPVfVCo=";
    return(
        <div className='infoBox'>
            
            <div className='cardContainer'>            
                <Card sx={{ maxWidth: 345 }}>
                <CardMedia
                    sx={{ height: 140 }}
                    image={info.humidity>80 ? RAIN_URL : info.temp > 15 ? HOT_URL : COLD_URL}
                    title="green iguana"
                />
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                    {info.city}
                    </Typography>
                    <Typography variant="body2"  component={"span"}>
                        <p>Temprature - {info.temp}&deg;C</p>
                        <p>Humidity - {info.humidity}</p>
                        <p>Min Temperature - {info.minTemp}&deg;C</p>
                        <p>Max Temperature - {info.maxTemp}&deg;C</p>   
                        <p>wether can be described as {info.weather}.</p>
                    </Typography>
                </CardContent>
      </Card>
      </div>

        </div>
    )
}