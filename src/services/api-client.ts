import axios from "axios";
const API_KEY = "3136d2cad0845ca2700187f1867b9738";
// type props =  {
//     city:string,
// }
export const getWeatherData =  async(city:string)=>{
     const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
     const response = await axios.get(url);
     console.log(response.data);
     return response.data;
}


export const getWeatherByCoords = async (lat: number, lon: number) => {
  return fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
  ).then((res) => res.json());
};