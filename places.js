function Places(location,landmark,timeOfyear,imageURL,notes){
    this.location = location;
    this.landmark = landmark;
    this.timeOfyear = timeOfyear;
    this.imageURL = imageURL;
    this.notes = notes;
}
Place.prototype.getdetails = function(){return `The ${this.landmark} is located in ${this.location} and is best visited during ${this.timeOfyear}. Notes: ${this.notes}`;}
function AddressBook(){
    this.places = [];
}
AddressBook.prototype.addPlace = function(place){this.places.push(place);}
AddressBook.prototype.getPlaces = function(){return this.places;}
