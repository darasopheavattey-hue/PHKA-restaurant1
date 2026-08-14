function searchMenu(){
    let input = document.getElementById("search").value.toLowerCase();
    let cards = document.querySelectorAll(".card");
        cards.forEach(function (card){

            let menuName =  card.querySelector("h2").innerHTML.toLowerCase();

            if(menuName.includes(input)){
                card.style.display = "block"
            }else{
                card.style.display = "none";
            }
        })
}