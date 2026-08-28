Is task mein hum ne JavaScript object ko localStorage mein save karna seekha.
Sab se pehle hum ne ek person object banaya jisme name: "Ali" aur age: 30 tha.
Phir JSON.stringify() ki help se object ko string mein convert kiya aur localStorage mein save kiya.
Us ke baad getItem() se saved data wapis liya aur JSON.parse() ki help se string ko dobara object mein convert kiya.
Phir parsed object ki name property ko console mein show kiya.

Is task ke test mein hum ne data ko serialize karne ke 3 methods dekhe.
Pehla method JSON.stringify() tha jo easy aur common method hai.
Doosra custom serialization tha jisme hum ne khud values ko string mein convert kiya.
Teesra method library ka tha jisme Lodash use kiya.

Challenge mein hum ne localStorage.removeItem("person") use karke sirf person key ko remove kiya.
Is se baqi localStorage data remove nahi hota.
