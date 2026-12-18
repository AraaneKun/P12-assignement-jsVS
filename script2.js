let idURL = new URLSearchParams(document.location.search)
let productId = idURL.get("id")


// Appeler l'API et récupérer tout les produits

const folderName = "smartphones";
let products;
fetch(`data/${folderName}/products.json`)
  .then(res => res.json())
  .then(data => {
       // console.log(data);
        products = data.products;
        details(data);
        tabon(data);
        photoSwitch(data)
// je cherche le bon tel 
// Je récupère les parametres dans l'URL



// Role : Affiche un telephone celon son id
// Parametre : 
// Retour : Aucun
function details(data){
    let section = document.querySelector(".product-gallery")
        data.products.forEach(tel => {
        if(productId == tel.id){
   
        let template = `<section class="product-gallery" aria-label="Images du produit">
        <div class="product-main-image">
          <img src="${tel.images[0]}" alt="${tel.title}, vue principale">
        </div>
        <div class="product-thumbnails" aria-label="Autres vues du produit">
        
          <img src="${tel.images[0]}" alt="${tel.title}, vue 1">
        
        
          <img src="${tel.images[1]}" alt="${tel.title}, vue 2">
        
        
          <img src="${tel.images[2]}" alt="${tel.title}, vue 3">
        
        </div>
      </section>
      
        <p class="product-brand">${tel.brand}</p>
        <h1 id="product-title">${tel.title}</h1>

        <div class="product-rating" aria-label="Note : ${tel.rating} sur 5">
          <span class="rating-stars" aria-hidden="true">
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-regular fa-star"></i>
            <i class="fa-regular fa-star"></i>
          </span>
          <span>${tel.rating}/ 5</span>
        </div>

        <p class="product-price">${tel.price}€</p>
        <p class="product-availability"><i class="fa-solid fa-circle-check" aria-hidden="true"></i> En stock — ${tel.stock} disponibles</p>
        <p class="product-short-description">${tel.description}</p>

        <div class="product-purchase">
          <div class="product-quantity">
            <label for="quantity">Quantité</label>
            <input id="quantity" name="quantity" type="number" min="1" max="25" value="1">
          </div>
          <button class="button button-primary product-add-button" type="button">
            <i class="fa-solid fa-cart-shopping" aria-hidden="true"></i>
            Ajouter au panier
          </button>
        </div>
        <p class="product-reference">Référence produit : ${tel.id}</p>`
        section.innerHTML += template
        }})
    }
})

function tabon(data){
    let nav = document.querySelector(".product-breadcrumb")
        data.products.forEach(tel=>{
            if(productId == tel.id){
                let template = `
                <nav class="product-breadcrumb" aria-label="Fil d’Ariane">
      <ol>
        <li><a href="index.html">Accueil</a></li>
        <li><a href="index.html#produits">Smartphones</a></li>
        <li aria-current="page">${tel.title}</li>
      </ol>
    </nav>`
    nav.innerHTML += template
            }
        })
}

// Role : Quand je clique sur une ptite images ca change la source de la grosse image
// Parametres : les petites et grosses photos
// Retour : aucun
function photoSwitch(){
    let div1 = document.querySelector(".product-thumbnails")
    let bigTof = document.querySelector(".product-main-image img")

        div1.addEventListener("click", (e)=>{
            if (e.target.tagName !== "IMG") return;

            bigTof.src = e.target.src;
            bigTof.alt = e.target.alt;

            })  
}