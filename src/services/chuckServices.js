export async function chuck(){

    const big = document.getElementById('big-h1');
    try{
        const rawData = await fetch ('https://api.chucknorris.io/jokes/random');
        //console.log(rawData);

        if (!rawData.ok || rawData.status !==200){
            console.log("Erreur lors de la réception des données : ", rawData.statusText);
            return;
        }
            const transformedData = await rawData.json();
            // console.log('Blague');
            // console.log(transformedData);
            
            const initialText = big.innerText;
            let isChanged = false;

            big.addEventListener("click", () => {
                if (isChanged) {
                    big.innerText = initialText;
                } else {
                    big.innerText = transformedData.value;
                }
                isChanged = !isChanged;
            });

    }catch(e){
        console.error(e);
    }

}