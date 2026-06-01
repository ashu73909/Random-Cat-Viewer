const button=document.getElementById("vBtn");
const container=document.getElementById("display-cont");

button.addEventListener("click",async ()=>{
    const response= await fetch('https://api.freeapi.app/api/v1/public/cats/cat/random',{
        method:'GET'
    });
    const recvData= await response.json();
    const item=recvData.data;

    container.innerHTML="";
    const card=document.createElement("div");
    card.classList.add("enhance-card");

    const div=document.createElement("div");
    div.innerHTML=`
        <p><strong>Name:</strong> ${item.name}</p>
        <p><strong>Temperament:</strong> ${item.temperament}</p>
        <p><strong>Origin:</strong> ${item.origin}</p>
        <p><strong>Description:</strong> ${item.description}</p>
    `;

    const image=document.createElement("img");
    image.src=item.image;
    image.style.maxHeight="150px";
    image.classList.add("image-enhance");

    card.append(div);
    card.append(image);
    container.append(card);
});
/**

const button = document.getElementById("vBtn");
const container = document.getElementById("display-cont");

button.addEventListener("click", async () => {
    try {
        const response = await fetch(
            "https://api.freeapi.app/api/v1/public/cats/cat/random"
        );

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const recvData = await response.json();
        const item = recvData.data;

        container.innerHTML = "";

        const card = document.createElement("div");
        card.classList.add("enhance-card");

        const div = document.createElement("div");
        div.innerHTML = `
            <p><strong>Name:</strong> ${item.name}</p>
            <p><strong>Temperament:</strong> ${item.temperament}</p>
            <p><strong>Origin:</strong> ${item.origin}</p>
            <p><strong>Description:</strong> ${item.description}</p>
        `;

        const image = document.createElement("img");
        image.src = item.image;
        image.style.maxHeight = "150px";
        image.classList.add("image-enhance");

        card.append(div);
        card.append(image);
        container.append(card);

    } catch (error) {
        console.error(error);

        container.innerHTML = `
            <div class="enhance-card">
                <h3>Failed to load cat 😿</h3>
                <p>${error.message}</p>
            </div>
        `;
    }
});
 */