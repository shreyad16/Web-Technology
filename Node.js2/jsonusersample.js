const user=
{
    name:"Shreya",
    age:20,
    city:"Nagpur"
};

//convert object to JSON
const jsonData=JSON.stringify(user);
console.log("JSON:",jsonData);

//convert JSON back to object
const objData=JSON.parse(jsonData);
console.log("Object:",objData);