
function getElement (id){
    const element = document.getElementById(id);
    return element;
}

const cardbtns = document.getElementsByClassName("card_btn");

for (const cardbutton of cardbtns){
    cardbutton.addEventListener("click", function(){
        // const productImg = cardbtn.parentNode.parentNode.childNodes[1].childNodes[1].src;
        const productImg = cardbutton.parentNode.parentNode.children[0].children[0].src;
        const productTitle = cardbutton.parentNode.parentNode.children[1].children[0].innerText;
        const productPrice = cardbutton.parentNode.parentNode.children[1].children[2].children[0].innerText;


        const totalPrice = getElement("total_price").innerText;

        const currentTotal = Number(productPrice) + Number(totalPrice);

        getElement("total_price").innerText = currentTotal;





       const cardContainer = getElement("card_container");
       const newCard = document.createElement("div");
       newCard.innerHTML = `
                        <div class="bg-gray-200 rounded-xl flex justify-between p-4 ">
                            <img class="w-10" src="${productImg}" alt="">
                            <div>
                                <h2 class="font-bold">${productTitle}</h2>
                                <h2 class="font-bold">${productPrice} tk</h2>
                              
                            </div>
                        </div>  
                    `

        cardContainer.append(newCard);
      
        let quantity = getElement("total_quantity").innerText;
        const currentQuantity  = Number(quantity) + 1;

         getElement("total_quantity").innerText = currentQuantity;
        //  quantity = currentQuantity; (কাজ করবে না কেন)
    })  
}


getElement("btn_clear").addEventListener("click",function(){
    const cardContainer = getElement("card_container");
    cardContainer.innerHTML= "";

    let quantity = getElement("total_quantity").innerText;
    let totalPrice = getElement("total_price").innerText;
    /* quantity = 0;
    totalPrice =0;
    কাজ করে না কেন
    */
    getElement("total_price").innerText = 0;
    getElement("total_quantity").innerText = 0;
})



















// traditional way to click button
/* 
getElement("card_btn_1").addEventListener("click",function(){
    const title = getElement("card_title_1").innerText;
    const price = getElement("card_price_1").innerText;

    // price update
    const totalPrice = getElement("total_price").innerText;

    const currentTotal = Number(price) + Number(totalPrice) ;

    getElement("total_price").innerText = currentTotal.toFixed(2);

    const cardContainer = getElement("card_container");

    const newCard = document.createElement("div");
    newCard.innerHTML = `
                        <div class="bg-gray-200 rounded-xl flex justify-between p-4 ">
                            <img class="w-10" src="./assets/furniture-1.png" alt="">
                            <div>
                                <h2 class="font-bold">${title}</h2>
                                <h2 class="font-bold">${price} tk</h2>
                              
                            </div>
                        </div>
    `
    cardContainer.append(newCard);
})
*/










// eventDelegation button clicked

document.getElementById("product_box").addEventListener("click",function(e){
    if(e.target.className.includes("card_btn")){
        alert("button clicked")
    }
})