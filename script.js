let favorites = []
const folderName = "smartphones";
let products;
fetch(`data/${folderName}/products.json`)
  .then(res => res.json())
  .then(data => {
    console.log(data);
    products = data.products;
    createProductCard(data.products)
   
    trierParBarre(data.price)
    filtreSearch(data.title)
    // Ecrivez ici le code à exécuter pour afficher les produits dans la page HTML
    // je recupere la liste déroulante qui permet de filtrer par categorie
    let categorieFilter = document.querySelectorAll(".control-group.brand-filter input")
    // console.log(categorieFilter)
    categorieFilter.forEach(catego => {
      catego.addEventListener("change", () => {
        let produits = trierParCategorie(data.products, catego.value)
        // console.log("j'ao choisi ",catego)
       createProductCard(produits)
      });
let categorieFilter1 = document.getElementById("sort-products")
    categorieFilter1.addEventListener("change", () => {
      let products1 = trierParPrixCroissantDecroissant(data.products, categorieFilter1.value)
      createProductCard(products1)
    })
    });


  })

// Role : Affiche dans le document "Les Telephones"
// Parametre : Products, le tableau de product
// Return : Rien
function createProductCard(products) {
  let section = document.getElementById("productsContainer")
  section.innerHTML = ""
  // Je parcours mon tableau de product :
  // Pour chacun des product,
  products.forEach(product => {
    // Je construit le template en injectant la donnée
    let template = `<article class="product-card">
          <a href="product.html?id=${product.id}" class="product-link">
            <div class="product-image">
              <img src="${product.images[0]}" alt="">

            </div>
             <div class="product-info">
              <p class="product-brand">${product.brand}</p>
              <h3>${product.title}</h3>
              <p class="product-description">${product.description}.</p>
              <div class="product-meta flex align-center space-between">
                <span class="product-rating"><i class="fa-solid fa-star" aria-hidden="true"></i> ${product.rating}</span>
                <span class="product-stock">${product.stock} en stock</span>
              </div>
              <p class="product-price">${product.price} €</p>
            </div>
          </a>
                    <div  class="favorite-button-wrapper hidden">
            <button data-lucia="${product.id}" class="favorite-button" type="button" aria-label="Ajouter ${product.title} aux favoris">
              <i class="fa-regular fa-heart" aria-hidden="true"></i>
              <i class="fa-solid fa-heart hidden" aria-hidden="true"></i>
            </button>
          </div>
        </article>
`
    // Je l'envoie dans le document là où je souhaite l'afficher
    section.innerHTML += template
    
  })
    favoris();

}

function favoris() {
  let btnFavs = document.querySelectorAll(".favorite-button");
  btnFavs.forEach(btnFav => {
    btnFav.addEventListener("click", () => {

      let id = btnFav.getAttribute("data-lucia")
      console.log(id)
      
      if(favorites.includes(id)){
        favorites.filter(e=>{return e.id !== id})
      }else{
        favorites.push(id)
      }
      let idk = btnFav.closest(".product-card");
      idk.classList.toggle("is-favorite");
    })
  });
}

// role : trier le tableau de produit en fonction du choix de l'utilisateur
// parametre : produits,le tableau de produit , et filtre la valeur du champs selectionné
// retour : le tableau filtré
function trierParCategorie(products, filtre) {
  if (filtre === "Samsung") {
    return products.filter(p => { return p.brand == "Samsung" })
} else if (filtre === "Apple") {
    return products.filter(p => { return p.brand == "Apple" })
  } else if (filtre === "Oppo") {
    return products.filter(p => { return p.brand == "Oppo" })
  } else if (filtre === "Realme") {
    return products.filter(p => { return p.brand == "Realme" })
  } else if (filtre === "Vivo") {
    return products.filter(p => { return p.brand == "Vivo" })
  } else {
    return products
  }
}

function trierParPrixCroissantDecroissant(products, filtre) {
  if (filtre === "price-ascending") {
    return products.sort((a,b) => a.price - b.price)
  } else if (filtre === "price-descending") {
    return products.sort((a,b) => b.price - a.price)
  } else if (filtre === "rating-ascending") {
    return products.sort((a,b) => a.rating - b.rating)
  } else if (filtre === "rating-descending") {
    return products.sort((a,b) => b.rating - a.rating)
  } else if (filtre === "alphabetical") {
    return products.sort((a,b) => a.title.localeCompare(b.title,"Fr"))
  } else {
    return products
  }
}

function trierParBarre(){
  let prix = document.getElementById("max-price");
  prix.addEventListener("input",()=>{
    //console.log(prix.value)
  let max = Number(prix.value);
  let produitFiltre = products.filter((p)=> p.price <= max);
  createProductCard(produitFiltre)
  })
}

function filtreSearch(){
let input = document.querySelector('input[type=search]');
input.addEventListener("input", () => {
  //console.log('Recherche soumise :', input.value);
  let recherche = input.value.toLowerCase();
  let lucia = products.filter((p)=> p.title.toLowerCase().includes(recherche)
    );
  createProductCard(lucia)
})
};
