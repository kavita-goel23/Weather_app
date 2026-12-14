const $=s=>document.querySelector(s);let unit="C",data,place;
const W=c=>c==0?["☀️","Clear sky","sunny"]:c<3?["⛅","Partly cloudy","cloudy"]:c==3?["☁️","Overcast","cloudy"]:c<50?["🌫️","Foggy","cloudy"]:c<60?["🌦️","Drizzle","rain"]:c<70?["🌧️","Rain","rain"]:c<80?["❄️","Snow","snow"]:c<85?["🌧️","Rain showers","rain"]:c<90?["❄️","Snow showers","snow"]:["⛈️","Thunderstorm","storm"];
const T=t=>Math.round(unit=="C"?t:t*9/5+32)+"°";
const say=m=>$("#out").innerHTML=`<p class="msg">${m}</p>`;
function render(){const c=data.current,d=data.daily,[i,t,k]=W(c.weather_code);document.body.className=k;
$("#out").innerHTML=`<div class="ico">${i}</div><div class="temp">${T(c.temperature_2m)}${unit}</div><div class="city">${place}</div><div class="desc">${t}</div>
<div class="stats"><div><b>${T(c.apparent_temperature)}</b>Feels like</div><div><b>${c.relative_humidity_2m}%</b>Humidity</div><div><b>${Math.round(c.wind_speed_10m)} km/h</b>Wind</div></div>
<div class="days">${d.time.slice(1,6).map((x,n)=>`<div>${new Date(x).toLocaleDateString("en",{weekday:"short"})}<span>${W(d.weather_code[n+1])[0]}</span>${T(d.temperature_2m_max[n+1])} / ${T(d.temperature_2m_min[n+1])}</div>`).join("")}</div>`}
async function load(lat,lon,name){say("Loading...");try{const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`);data=await r.json();place=name;render();try{localStorage.setItem("wx",JSON.stringify([lat,lon,name]))}catch{}}catch{say("Could not load the weather. Check your internet and try again.")}}
async function find(q){say("Searching...");try{const r=await(await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=1`)).json();if(!r.results)return say("City not found. Try another name.");const p=r.results[0];load(p.latitude,p.longitude,`${p.name}, ${p.country||""}`)}catch{say("Search failed. Check your internet.")}}
$("#f").onsubmit=e=>{e.preventDefault();find($("#q").value.trim())};
$("#u").onclick=()=>{unit=unit=="C"?"F":"C";$("#u").textContent=`Switch to °${unit=="C"?"F":"C"}`;data&&render()};
$("#loc").onclick=()=>navigator.geolocation?navigator.geolocation.getCurrentPosition(p=>load(p.coords.latitude,p.coords.longitude,"Your location"),()=>say("Location permission denied. Search for a city instead.")):say("Location is not supported.");
let last;try{last=JSON.parse(localStorage.getItem("wx"))}catch{}
last?load(...last):find("Delhi");
