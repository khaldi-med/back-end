async function userData(){
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users/3');
    if (!response.ok) {
        throw new Error(response.status);  
      }
     const data = await response.json()
	  console.log(data);
  }
  catch(error){
    console.error(error);
  }
}

userData();
