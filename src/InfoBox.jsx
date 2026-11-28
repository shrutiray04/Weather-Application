import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';


export default function InfoBox({ info }) {
  const INIT_URL= "https://images.unsplash.com/photo-1572687413625-cb2c4d9c4d32?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8ZHVzdHklMjB3ZWF0aGVyfGVufDB8fDB8fHww";

  const HOT_URL = "https://i.guim.co.uk/img/media/77ae8a2fb004bef87ed43e65f46d8569b55e038f/0_130_3500_2100/master/3500.jpg?width=465&dpr=1&s=none&crop=none";
  const COLD_URL = "https://ukhsa.blog.gov.uk/wp-content/uploads/sites/33/2014/10/1280px-UK_snow_February_2_2009_img008-1024x680.jpg";
  const RAIN_URL = "https://img.freepik.com/free-photo/weather-effects-composition_23-2149853295.jpg?semt=ais_hybrid&w=740&q=80";

  return (
    <div className="InfoBox">
      <div className="classContainer">
      <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={info.humidity > 80 
          ? RAIN_URL 
          : info.temp > 15 
          ? HOT_URL 
          : COLD_URL
        }
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city} {
          info.humidity > 80 
          ? <ThunderstormIcon/>
          : info.temp > 15 
          ? <SunnyIcon/>
          : <AcUnitIcon/>
        }
        </Typography>
        <Typography variant="body2" color="text.secondary">
  Temperature = {info.temp}&deg;C <br/>
  Humidity = {info.humidity}<br/>
  Min Temp = {info.tempMin}&deg;C<br/>
  Max Temp = {info.tempMax}&deg;C
</Typography>
      </CardContent>
    </Card>
    </div>
    </div>
  );
}



  // let info = {
  //   city: "Delhi",
  //   feelsLike: 24.84,
  //   temp: 25.05,
  //   tempMin: 25.05,
  //   tempMax: 25.05,
  //   humidity: 47,
  //   weather: "haze"
  // };