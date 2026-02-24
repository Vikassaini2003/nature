let natureData = [
{id:1,name:"Mountain",image:"https://images.unsplash.com/photo-1501785888041-af3ef285b470"},
{id:2,name:"Forest",image:"https://images.unsplash.com/photo-1441974231531-c6227db76b6e"},
{id:3,name:"Beach",image:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e"}
]

let container = document.getElementById("cardContainer")

for(let i=0;i<natureData.length;i++){

let div = document.createElement("div")
div.className="card"

div.innerHTML=
"<img src='"+natureData[i].image+"'>"+
"<h3>"+natureData[i].name+"</h3>"+
"<p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>"+
"<button>Read More</button>"

container.appendChild(div)

}