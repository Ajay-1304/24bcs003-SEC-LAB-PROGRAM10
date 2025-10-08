function loaduser(){
    const result = document.getElementById(result)
    fetch("https://jsonplaceholder.typicode.com/users")
    .then((response)=>{
        if(!response){
            throw new Error("internet issue")
        }
        return response.json()
    }).then((data)=>{
           data.map((Value)=>{
            console.log(Value.username,value.email,value.address.city)
                result.innerHTML+=`<li><b>${value.username}</b> -${value.email} -${value.address}</li>`
           })
    }).catch((Error)=>{
       throw new Error("no data fopund",err) 
    })
}