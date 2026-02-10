let addressbook=new AddressBook();
document.getElementById("place-form").addEventListener("submit",function(event){
    event.preventDefault();
    const location=document.getElementById("location").value;
    const landmark=document.getElementById("landmark").value;
    const timeOfyear=document.getElementById("timeOfyear").value;
    const imageURL=document.getElementById("imageURL").value;
    const notes=document.getElementById("notes").value;
    const place=new Places(location,landmark,timeOfyear,imageURL,notes);
    addressbook.addPlace(place);
    displayPlaces();
    this.reset();
});
function displayPlaces(){
    const placesList=document.getElementById("places-list");
    placesList.innerHTML="";
    addressbook.getPlaces().forEach(function(place){
        const li = document.createElement("li");
        li.textContent=place.location;
        li.addEventListener("click",function(){
            detailsDiv.innerHTML =
            `<p>${place.country}</p> 
            <p>${place.landmark}</p>
            <p>${place.timeOfyear}</p>
            <p>${place.description}</p>`;
            document.getElementById("place-image").src=place.imageURL;
            document.getElementById("place-details").textContent=place.getdetails();
            alert(place.getdetails());
        });
        ul.appendChild(li);
    });
}