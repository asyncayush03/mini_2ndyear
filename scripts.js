const API_KEY="999bf9e881904a23aeda028650049e63";
const url="https://newsapi.org/v2/everything?q=";



window.addEventListener("load",()=>fetchNews("India")); 
 function reload(){
    window.location.reload();
 }

async function fetchNews(query){
 const res = await fetch(`${url}${query}&from=2024-01-01&to=2024-01-11&sortBy=popularity&sources=bbc-news&apikey=${API_KEY}`);
  const data = await res.json();
  bindData(data.articles);
}
function bindData(articles){                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           
    const cardsContainer = document.getElementById('cards-container');
    const newsCardTemplate = document.getElementById('template-news');
     cardsContainer.innerHTML= "";


     articles.forEach(article =>{
        if(!article.urlToImage) return;
        const cardClone= newsCardTemplate.content.cloneNode(true);
        fillDataInCard(cardClone,article);
        cardsContainer.appendChild(cardClone); 
     });
}

function fillDataInCard(cardClone,article){
    const newsImg= cardClone.querySelector('#news-image');
    const newsTitle= cardClone.querySelector('#news-title');
    const newsSource= cardClone.querySelector('#news-source');
    const newsContent= cardClone.querySelector('#news-content');

    newsImg.src=article.urlToImage;
    newsTitle.innerHTML= article.title;
    newsContent.innerHTML=article.description;


    const date= new Date(article.publishedAt).toLocaleString("en-Us",{
        timeZone:"Asia/jakarta"
    });

    newsSource.innerHTML=`${article.source.name} . ${date}`;

    cardClone.firstElementChild.addEventListener('click',()=>{
     window.open(article.url,"_blank");
    });
   

     
}


const searchButton=document.getElementById("button");
const searchText=document.getElementById("input");

searchButton.addEventListener('click',()=>{
    const query=searchText.value;
    if(!query) return;
    fetchNews(query);

});