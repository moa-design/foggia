
const products = [
  {
    brand:'FOGGIA', name:'Mozzarella cilindro', format:'Cilindro', badge:'Línea Foggia', presentations:['1,5 kg','3,5 kg'], presentationImages:['img/MUZA1.5KG foggia.webp','img/MUZA3KG-foggia.webp'], image:'img/foggia-muzza1.png', imageAlt:'Muzzarella cilindro Foggia',
    description:'Mozzarella en formato cilindro, pensada para pizzerías, gastronomía y distribuidores que buscan buen derretido, rendimiento y corte práctico.',
    use:'Pizzas, empanadas, sándwiches calientes, tartas y recetas de horno.', conservation:'Conservar entre 0° y 6°.',
    nutritionPortion:'Por porción de 30 g (1 rebanada)',
    nutrition:{'Valor energético':'94 Kcal / 395 KJ','Carbohidratos':'0 g','Azúcares totales':'0 g','Azúcares agregados':'0 g','Proteínas':'6,24 g','Grasas totales':'7,50 g','Grasas saturadas':'5,25 g','Sodio':'146 mg','Calcio':'242 mg'}
  },
  {
    brand:'FOGGIA', name:'Mozzarella plancha', format:'Plancha', badge:'Gran escala', presentations:['10 kg'], presentationImages:['img/plancha foggia10KG.webp'], image:'img/plancha-mozza-foggia.png', imageAlt:'Muzzarella plancha Foggia',
    description:'Plancha de mozzarella para operación intensiva, ideal para clientes que necesitan volumen, consistencia y optimización de cocina.',
    use:'Pizzerías de alto volumen, fábricas de comida, distribuidores y cocina industrial.', conservation:'Conservar entre 0° y 6°.',
    nutritionPortion:'Por porción de 30 g (1 rebanada)',
    nutrition:{'Valor energético':'94 Kcal / 395 KJ','Carbohidratos':'0 g','Azúcares totales':'0 g','Azúcares agregados':'0 g','Proteínas':'6,24 g','Grasas totales':'7,50 g','Grasas saturadas':'5,25 g','Sodio':'146 mg','Calcio':'242 mg'}
  },
  {
    brand:'FOGGIA', name:'Cheddar pouch', format:'Pouch', badge:'Sabor intenso', presentations:['1 kg','3 kg'], presentationImages:['img/CHEDDAR 1kg.webp','img/CHEDDAR  3kg.webp'], image:'img/cheddar-foggia.png', imageAlt:'Cheddar pouch Foggia',
    description:'Cheddar en pouch para uso gastronómico, práctico de dosificar y pensado para preparaciones calientes con textura cremosa.',
    use:'Hamburguesas, papas, nachos, sándwiches, toppings y cocina rápida.', conservation:'Conservar entre 0° y 6°. Una vez abierto consumir preferentemente dentro de los 7 dias. ',
    nutritionPortion:'Por porción de 30 g (2 cucharadas)',
    nutrition:{'Valor energético':'118 Kcal / 494 KJ','Carbohidratos':'0,5 g','Azúcares totales':'0,5 g','Azúcares añadidos':'0,0 g','Proteínas':'7,4 g','Grasas totales':'9,6 g','Grasas saturadas':'6,3 g','Grasas trans':'0,2 g','Fibra alimentaria':'0,0 g','Sodio':'192 mg'}
  },
  {
    brand:'FOGGIA', name:'Mattinata pouch', format:'Pouch', badge:'Cremoso', presentations:['1 kg','3 kg'], presentationImages:['img/MATTINATA 1kg.webp','img/MATTINATA 3kg.webp'], image:'img/mattinata.png', imageAlt:'Mattinata queso crema Foggia',
    description:'Queso crema estilo Mattinata en pouch, desarrollado para sumar practicidad, rendimiento y una terminación cremosa en cocina profesional.',
    use:'Pastas, salsas, gratinados, rellenos, sandwiches calientes, postres, tortas y platos de rotación gastronómica.', conservation:'Conservar entre 0° y 6°. Una vez abierto consumir preferentemente dentro de los 7 dias.',
    nutritionPortion:'Por porción de 30 g (2 cucharadas)',
    nutrition:{'Valor energético':'62 Kcal / 259 KJ','Carbohidratos':'1,1 g','Azúcares totales':'0,9 g','Azúcares añadidos':'0,0 g','Proteínas':'2,0 g','Grasas totales':'5,5 g','Grasas saturadas':'3,8 g','Grasas monoinsaturadas':'1,5 g','Grasas poliinsaturadas':'0,2 g','Grasas trans':'0,0 g','Fibra alimentaria':'0,0 g','Sodio':'59 mg'}
  },
  {
    brand:'LAS MARIANAS', name:'Mozzarella cilindro', format:'Cilindro', badge:'Las Marianas', presentations:['1,5 kg','3,5 kg'], presentationImages:['img/MUZZA1.5KG-MARIANAS.webp','img/MUZZA 3KG-MARIANAS.webp'], image:'img/las-marianas-muzza.png', imageAlt:'Muzzarella cilindro Las Marianas',
    description:'Línea Las Marianas en formato cilindro, con presentación práctica para consumo gastronómico y distribución.',
    use:'Pizzerías, comercios gastronómicos, rotiserías y recetas familiares.', conservation:'Conservar entre 0° y 6°.',
    nutritionPortion:'Por porción de 30 g (1 rebanada)',
    nutrition:{'Valor energético':'92 Kcal / 385 KJ','Carbohidratos':'0,0 g','Proteínas':'6,2 g','Grasas totales':'7,5 g','Grasas saturadas':'5,2 g','Sodio':'166 mg','Calcio':'262 mg'}
  },
  {
    brand:'LAS MARIANAS', name:'Mozzarella plancha', format:'Plancha', badge:'Las Marianas', presentations:['10 kg'], presentationImages:['img/plancha MARIANAS10KG.webp'], image:'img/las-marianas-barra.png', imageAlt:'Muzzarella plancha Las Marianas',
    description:'Mozzarella Las Marianas en plancha de 10 kg para clientes que requieren volumen y practicidad en producción.',
    use:'Producción gastronómica, distribuidores, pizzerías y cocina de alto rendimiento.', conservation:'Conservar entre 0° y 6°.',
    nutritionPortion:'Por porción de 30 g (1 rebanada)',
    nutrition:{'Valor energético':'92 Kcal / 385 KJ','Carbohidratos':'0,0 g','Proteínas':'6,2 g','Grasas totales':'7,5 g','Grasas saturadas':'5,2 g','Sodio':'166 mg','Calcio':'262 mg'}
  }
];

const recipes = [
  { title:'Pizza mozzarella clásica', image:'img/recipe-pizza.webp', category:'Pizzería', time:'25 min', difficulty:'Fácil', product:'Mozzarella Foggia 3.5 Kg.', description:'Una pizza simple, equilibrada y pensada para destacar el derretido parejo de la mozzarella.', ingredients:['Masa de pizza','Salsa de tomate','Mozzarella Foggia','Orégano','Aceite de oliva'], steps:['Estirar la masa y cubrir con salsa de tomate.','Agregar mozzarella Foggia en cantidad pareja.','Hornear fuerte hasta que la base esté dorada.','Terminar con orégano y aceite de oliva.'] },
  { title:'Sándwich caliente caprese', image:'img/recipe-sandwich.webp', category:'Lunch', time:'15 min', difficulty:'Fácil', product:'Mozzarella Foggia 1.5 Kg.', description:'Una opción simple para cafeterías, bares o cocina diaria con identidad italiana.', ingredients:['Pan de campo','Mozzarella Foggia','Tomate','Albahaca','Pesto suave'], steps:['Abrir el pan y untar pesto.','Sumar tomate, albahaca y mozzarella.','Tostar en plancha hasta fundir.','Servir caliente con aceite de oliva.'] },
  { title:'Empanadas de mozzarella y cebolla', image:'img/recipe-empanadas.webp', category:'Horno', time:'35 min', difficulty:'Media', product:'Mozzarella Foggia 3.5 Kg.', description:'Relleno cremoso, sabroso y estable para producción gastronómica.', ingredients:['Tapas de empanada','Mozzarella Foggia','Cebolla caramelizada','Pimienta','Huevo para pintar'], steps:['Preparar la cebolla caramelizada y dejar enfriar.','Mezclar con mozzarella en cubos.','Rellenar, cerrar y pintar con huevo.','Hornear hasta dorar.'] },
  { title:'Lasagna de mozzarella', image:'img/recipe-lasagna.webp', category:'Familia', time:'55 min', difficulty:'Media', product:'Mozzarella Foggia 10 Kg.', description:'Receta abundante para mostrar cuerpo, gratinado y sabor en preparaciones de horno.', ingredients:['Láminas de pasta','Salsa bolognesa','Mozzarella Foggia','Bechamel','Queso rallado'], steps:['Intercalar pasta, salsa, bechamel y mozzarella.','Repetir capas hasta completar la fuente.','Cubrir con mozzarella y queso rallado.','Hornear hasta gratinar.'] },
  { title:'Tarta de tomate y mozzarella', image:'img/recipe-tarta.webp', category:'Vegetariana', time:'40 min', difficulty:'Fácil', product:'Mozzarella Foggia 1.5 Kg.', description:'Una receta fresca y liviana para sumar al recetario de la marca.', ingredients:['Masa de tarta','Tomates','Mozzarella Foggia','Albahaca','Aceite de oliva'], steps:['Prehornear la masa unos minutos.','Cubrir con tomate y mozzarella.','Hornear hasta fundir y dorar.','Terminar con albahaca fresca.'] },
  { title:'Hamburguesa con cheddar', image:'img/recipe-burger.webp', category:'Fast food', time:'20 min', difficulty:'Fácil', product:'Cheddar Foggia 1 Kg.', description:'Cheddar cremoso aplicado en caliente sobre la carne para lograr una cobertura pareja y bien fundida.', ingredients:['Pan de hamburguesa','Medallón de carne','Cheddar Foggia','Lechuga','Tomate','Mayonesa'], steps:['Cocinar el medallón en plancha bien caliente.','Aplicar el cheddar en pouch sobre la carne al sacarla del fuego.','Armar la hamburguesa con los vegetales y la mayonesa.','Servir inmediatamente.'] },
  { title:'Papas con cheddar', image:'img/recipe-papas.webp', category:'Snack', time:'15 min', difficulty:'Fácil', product:'Cheddar Foggia 1 Kg.', description:'Cheddar en pouch directo sobre papas crujientes: la aplicación más rápida y rendidora del producto.', ingredients:['Papas fritas','Cheddar Foggia','Ciboulette','Cebolla caramelizada','Sal'], steps:['Freír o hornear las papas hasta lograr textura crujiente.','Disponer las papas en fuente o cono.','Aplicar cheddar con el pouch en cantidad pareja.','Terminar con ciboulette y cebolla caramelizada.'] },
  { title:'Torta de queso crema', image:'img/recipe-torta.webp', category:'Postre', time:'45 min', difficulty:'Media', product:'Mattinata Foggia 1 Kg.', description:'Postre cremoso con base de galletitas y relleno de queso crema Mattinata, sin necesidad de horno.', ingredients:['Galletitas de vainilla','Manteca','Mattinata Foggia','Azúcar','Jugo de limón','Gelatina sin sabor'], steps:['Triturar las galletitas y mezclar con manteca derretida. Formar la base en molde.','Mezclar Mattinata con azúcar, jugo de limón y gelatina hidratada.','Volcar el relleno sobre la base y nivelar.','Llevar a la heladera mínimo 3 horas antes de servir.'] },
  { title:'Pasta cremosa con Mattinata', image:'img/recipe-salsa.webp', category:'Pasta', time:'20 min', difficulty:'Fácil', product:'Mattinata Foggia 1 Kg.', description:'Salsa express de queso crema para pasta: untuosa, rendidora y lista en minutos.', ingredients:['Pasta corta o larga','Mattinata Foggia','Ajo','Nuez moscada','Pimienta negra','Parmesano rallado'], steps:['Cocinar la pasta al dente y reservar agua de cocción.','Rehogar el ajo en aceite de oliva a fuego bajo.','Agregar Mattinata con un chorrito del agua de pasta y mezclar hasta obtener salsa homogénea.','Incorporar la pasta, condimentar y servir con parmesano.'] }
];

const productGrid = document.getElementById('productGrid');
const homeRecipeGrid = document.getElementById('homeRecipeGrid');
const allRecipeGrid = document.getElementById('allRecipeGrid');
const modal = document.getElementById('quickModal');
const modalContent = document.getElementById('modalContent');

function productImageMarkup(product, small = false) {
  const src = small ? product.presentationImages[0] : product.image;
  return `<div class="product-photo ${small ? 'product-photo-card' : 'product-photo-modal'}"><img src="${src}" alt="${product.imageAlt || product.name}" loading="lazy" decoding="async"></div>`;
}

function renderProducts() {
  if (!productGrid) return;
  productGrid.innerHTML = products.map((product, index) => {
    const presButtons = product.presentations.map((pres, j) =>
      `<button class="btn-pres" data-type="product" data-index="${index}" data-pres="${j}" aria-label="Ver ${product.name} ${pres}">${pres}</button>`
    ).join('');
    return `
    <article class="product-card reveal ${product.brand === 'LAS MARIANAS' ? 'is-marianas-product' : ''}" aria-label="${product.name}">
      ${productImageMarkup(product, true)}<span class="product-brand product-brand--${product.brand === 'LAS MARIANAS' ? 'marianas' : 'foggia'}">${product.brand}</span><h3>${product.name}</h3>
      <div class="pres-buttons">${presButtons}</div>
    </article>`;
  }).join('');
}

function recipeCard(recipe, index) {
  return `<article class="recipe-card reveal" tabindex="0" data-type="recipe" data-index="${index}" aria-label="Abrir receta ${recipe.title}">
    <div class="recipe-image"><img src="${recipe.image}" alt="${recipe.title}" loading="lazy" decoding="async"></div>
    <div class="recipe-body"><div class="recipe-meta"><span>${recipe.category}</span><span>${recipe.time}</span></div><h3>${recipe.title}</h3><p>${recipe.description}</p><button class="btn secondary" data-type="recipe" data-index="${index}">Ver receta</button></div>
  </article>`;
}

function renderRecipes() {
  if (homeRecipeGrid) homeRecipeGrid.innerHTML = recipes.slice(0, 3).map(recipeCard).join('');
  if (allRecipeGrid) allRecipeGrid.innerHTML = recipes.map(recipeCard).join('');
}

function openProductModal(index, presIndex = 0) {
  const product = products[index];
  const presImg = product.presentationImages[presIndex];
  const portion = product.nutritionPortion ? `<p class="nutrition-portion">${product.nutritionPortion}</p>` : '';
  const rows = Object.entries(product.nutrition).map(([key, value]) => `<div class="nutrition-row"><span>${key}</span><span>${value}</span></div>`).join('');
  const brandLogo = product.brand === 'LAS MARIANAS'
    ? `<img src="img/logo-las-marianas.webp" alt="Las Marianas" class="modal-brand-logo">`
    : `<img src="img/logo-foggia.png" alt="Foggia" class="modal-brand-logo">`;
  modalContent.className = 'modal-content product-layout';
  const photoHtml = `<div class="product-photo product-photo-modal"><img src="${presImg}" alt="${product.name} ${product.presentations[presIndex]}" loading="eager" decoding="async"></div>`;
  modalContent.innerHTML = `<div class="modal-media product-modal-media">${photoHtml}</div><div class="modal-info">${brandLogo}<h2>${product.name}</h2><p>${product.description}</p><div class="info-list"><div><strong>Formato</strong>${product.format}</div><div><strong>Presentaciones</strong>${product.presentations.join(' / ')}</div><div><strong>Uso sugerido</strong>${product.use}</div><div><strong>Conservación</strong>${product.conservation}</div></div><div class="nutrition"><h3>Tabla nutricional</h3>${portion}${rows}</div></div>`;
  openModalShell();
}

function openRecipeModal(index) {
  const recipe = recipes[index];
  const ingredients = recipe.ingredients.map(item => `<li>${item}</li>`).join('');
  const steps = recipe.steps.map(item => `<li>${item}</li>`).join('');
  modalContent.className = 'modal-content recipe-layout';
  modalContent.innerHTML = `<div class="recipe-modal-art"><img src="${recipe.image}" alt="${recipe.title}" loading="eager" decoding="async"></div><div class="modal-info"><span class="tag">${recipe.category}</span><h2>${recipe.title}</h2><p>${recipe.description}</p><div class="info-list"><div><strong>Tiempo</strong>${recipe.time}</div><div><strong>Dificultad</strong>${recipe.difficulty}</div><div><strong>Producto sugerido</strong>${recipe.product}</div><div><strong>Formato</strong>Quick view editable</div></div><h3>Ingredientes</h3><ul class="ingredient-list">${ingredients}</ul><h3>Preparación</h3><ol class="recipe-steps">${steps}</ol></div>`;
  openModalShell();
}

function openModalShell() {
  if (!modal) return;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

renderProducts(); renderRecipes();
const observer = new IntersectionObserver((entries) => { entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('is-visible'); }); }, { threshold: 0.16 });
function observeReveals(){ document.querySelectorAll('.reveal').forEach(el => observer.observe(el)); }
observeReveals(); setTimeout(observeReveals, 60);

document.addEventListener('click', (event) => {
  if (event.target.closest('[data-close]')) return closeModal();
  const trigger = event.target.closest('[data-type]'); if (!trigger) return;
  const type = trigger.dataset.type; const index = Number(trigger.dataset.index);
  if (type === 'product') openProductModal(index, Number(trigger.dataset.pres || 0)); if (type === 'recipe') openRecipeModal(index);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeModal();
  if ((event.key === 'Enter' || event.key === ' ') && document.activeElement.dataset.type) {
    event.preventDefault(); const { type, index } = document.activeElement.dataset;
    if (type === 'product') openProductModal(Number(index)); if (type === 'recipe') openRecipeModal(Number(index));
  }
});
const toggle = document.querySelector('.nav-toggle'); const nav = document.querySelector('.nav');
if (toggle && nav) { toggle.addEventListener('click', () => { const open = nav.classList.toggle('is-open'); toggle.setAttribute('aria-expanded', String(open)); }); nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); })); }


/* Hero slider */
const heroSlides = document.querySelectorAll('.hero-slide');
const heroDots = document.querySelectorAll('[data-hero-dot]');
let heroIndex = 0;
let heroTimer = null;

function setHeroSlide(index){
  if (!heroSlides.length) return;
  heroIndex = index % heroSlides.length;
  heroSlides.forEach((slide, i) => slide.classList.toggle('is-active', i === heroIndex));
  heroDots.forEach((dot, i) => dot.classList.toggle('is-active', i === heroIndex));
}
function startHeroSlider(){
  if (heroSlides.length < 2) return;
  clearInterval(heroTimer);
  heroTimer = setInterval(() => setHeroSlide(heroIndex + 1), 5500);
}
heroDots.forEach(dot => dot.addEventListener('click', () => {
  setHeroSlide(Number(dot.dataset.heroDot));
  startHeroSlider();
}));
setHeroSlide(0);
startHeroSlider();


/* Hero slider v11 */
(function(){
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('[data-hero-dot]');
  if (!slides.length) return;
  let index = 0;
  let timer = null;

  function go(i){
    index = (i + slides.length) % slides.length;
    slides.forEach((slide, s) => slide.classList.toggle('is-active', s === index));
    dots.forEach((dot, d) => dot.classList.toggle('is-active', d === index));
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      go(Number(dot.dataset.heroDot || 0));
      clearInterval(timer);
      timer = setInterval(() => go(index + 1), 6000);
    });
  });

  go(0);
  if (slides.length > 1) timer = setInterval(() => go(index + 1), 6000);
})();


/* back to top */
const btn = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if(window.scrollY > 300){
    btn.classList.add("show");
  } else {
    btn.classList.remove("show");
  }
});

if(btn){
  btn.addEventListener("click", () => {
    window.scrollTo({
      top:0,
      behavior:"smooth"
    });
  });
}
