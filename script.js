let users = [
  {
    name: "amisha rathore",
    pic: "images/1.jpg",
    bio: "silent chaos in a loud world 🌑🖤 | not for everyone",
  },
  {
    name: "amita mehta",
    pic: "images/2.jpg",
    bio: "main character energy 🎬 | coffee > everything ☕✨",
  },
  {
    name: "isha oberoi",
    pic: "images/3.jpg",
    bio: "walking through dreams in doc martens 💭🖤 | late night thinker",
  },
  {
    name: "Ojin Oklawa",
    pic: "images/4.jpg",
    bio: "too glam to give a damn 💅 | filter free soul",
  },
  {
    name: "diya bansal",
    pic: "images/5.jpg",
    bio: "a little chaos, a lot of art 🎨✨ | just vibes",
  },
  {
    name: "tanay rawat",
    pic: "images/6.jpg",
    bio: "don’t text, just vibe 🪩 | soft heart, sharp mind",
  },
  {
    name: "mohit chhabra",
    pic: "images/7.jpg",
    bio: "aesthetic overload 📸🕊️ | living in lowercase",
  },
];


const themeBtn = document.querySelector("#themeBtn");
let savedTheme = localStorage.getItem("theme");
if(savedTheme === "light"){
    document.body.classList.add("light");
    themeBtn.textContent = "🌙";
} else {
    document.body.classList.remove("light");
    themeBtn.textContent = "☀️";
}
themeBtn.addEventListener("click", function(){
  document.body.classList.toggle("light");

  if(document.body.classList.contains("light")){
    themeBtn.textContent = "🌙";
    localStorage.setItem("theme", "light");
    
  } else {
    themeBtn.textContent = "☀️";
    localStorage.setItem("theme", "dark");
  }
});

let cards = document.querySelector(".cards");
let inp = document.querySelector(".inp");

function showUsers(arr) {
  arr.forEach(function (user) {
    // Create outer card div
    const card = document.createElement("div");
    card.classList.add("card");

    // Create image
    const img = document.createElement("img");
    img.src = user.pic;
    img.classList.add("bg-img");

    // Create blurred-layer div
    const blurredLayer = document.createElement("div");
    blurredLayer.style.backgroundImage = `url(${user.pic})`;
    blurredLayer.classList.add("blurred-layer");

    // Create content div
    const content = document.createElement("div");
    content.classList.add("content");

    // Create h3 and paragraph
    const heading = document.createElement("h3");
    heading.textContent = user.name;

    const para = document.createElement("p");
    para.textContent = user.bio;

    // Append heading and paragraph to content
    content.appendChild(heading);
    content.appendChild(para);

    // Append all to card
    card.appendChild(img);
    card.appendChild(blurredLayer);
    card.appendChild(content);

    // Finally, append card to the body or any container
    cards.appendChild(card);
  });
}

showUsers(users);

inp.addEventListener("input", function () {

  let newUsers = users.filter(function(user){
    return user.name.startsWith(inp.value);
  });

  cards.innerHTML = "";

 if (newUsers.length === 0) {
    console.log("IF BLOCK IS RUNNING");
    cards.innerHTML = `
    <h1 style="color:white; font-size:40px;">
        No User Found
    </h1>`;
} else {
    console.log("ELSE BLOCK IS RUNNING");
    showUsers(newUsers);
}

});