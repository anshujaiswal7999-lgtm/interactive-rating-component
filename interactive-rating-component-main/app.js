const rating_button=document.querySelectorAll("h3");
const submit_btn=document.querySelector(".submit");
const hide=document.querySelector(".container");
const change_text=document.querySelector(".thankyou h4");
const show=document.querySelector(".thankyou ");
let rating;

rating_button.forEach((h3)=>{
    h3.addEventListener("click",()=>{
        rating_button.forEach((h3)=>{
    h3.classList.remove("selected");
        });
     rating=h3.textContent;
     h3.classList.add("selected");
     console.log(rating);
     
});

show.style.display="none";
});
submit_btn.addEventListener("click",()=>{
   
 if(rating){
  console.log(rating);
   hide.style.display="none";
   change_text.textContent=`You selected ${rating} out of  5`;
   show.style.display="flex";
   
 }
})
