const products = [
    {
    name: 'replica gbb pistola glock 17 umarex gen 5 negra (by vfc)',
    price: '161,99 €',
    type: 'Pistolas',
    stars: 'https://i.ibb.co/s9V1kNKP/Zysx-XOJIe-SBy-copia.png',
    reviews: 37,
    seller: 'hobbyexpert',
    link: 'https://www.hobbyexpert.es/replica-gbb-pistola-glock-17-umarex-gen-5-negra-by-vfc',
    image: 'https://www.hobbyexpert.es/media/amasty/webp/catalog/product/cache/cb4a6b3184aee87fe15ef4e8b97bd9d9/R/E/REPLICA_GBB_PISTOLA_GLOCK_17_GEN_5_UMAREX_BY_VFC_NEGRA_01_jpeg.webp'
    },
    {
    name: 'replica aeg ak e&l elakm essential a101s',
    price: '299,99 €',
    type: 'Fusiles de Asalto',
    stars: 'https://i.ibb.co/s9V1kNKP/Zysx-XOJIe-SBy-copia.png',
    reviews: 1,
    seller: 'hobbyexpert',
    link: 'https://www.hobbyexpert.es/replica-aeg-ak-e-l-elakm-essential-a101s',
    image: 'https://www.hobbyexpert.es/media/amasty/webp/catalog/product/cache/3fba745dcec88e97bfe808bedc471260/R/E/REPLICA_AEG_AK_E_L_ELAKM_ESSENTIAL_A101S_01_5_jpeg.webp'
    },
    {
    name: 'replica aeg m4 vfc avalon mk18 daniel defense negra/tan (gate aster)',
    price: '458,99 €',
    type: 'Fusiles de Asalto',
    stars: 'https://i.ibb.co/s9V1kNKP/Zysx-XOJIe-SBy-copia.png',
    reviews: 1,
    seller: 'hobbyexpert',
    link: 'https://www.hobbyexpert.es/replica-aeg-m4-vfc-avalon-mk18-daniel-defense-negra-tan-gate-aster',
    image: 'https://www.hobbyexpert.es/media/amasty/webp/catalog/product/cache/3fba745dcec88e97bfe808bedc471260/V/F/VFC_AVALON_MK18_DANIEL_DEFENSE_NEGRA_TAN_ASTER_01_jpeg.webp'
    },
    {
    name: 'replica aeg vector krytac kriss vector gen.2 ecu etu negra',
    price: '564,99 €',
    type: 'Subfusiles',
    stars: 'https://i.ibb.co/s9V1kNKP/Zysx-XOJIe-SBy-copia.png',
    reviews: '11',
    seller: 'hobbyexpert',
    link: 'https://www.hobbyexpert.es/replica-aeg-vector-krytac-kriss-vector-gen-2-ecu-etu-negra',
    image: 'https://www.hobbyexpert.es/media/amasty/webp/catalog/product/cache/3fba745dcec88e97bfe808bedc471260/R/E/REPLICA_AEG_VECTOR_KRYTAC_KRISS_VECTOR_G2_ECU_ETU_NEGRA_01_jpeg.webp'
    },
    {
    name: 'replica aeg ak lct ak-moe negra',
    price: '275,99 €',
    type: 'Subfusiles',
    stars: 'https://i.ibb.co/s9V1kNKP/Zysx-XOJIe-SBy-copia.png',
    reviews: '21',
    seller: 'hobbyexpert',
    link: 'https://www.hobbyexpert.es/replica-aeg-ak-lct-ak-moe-negra',
    image: 'https://www.hobbyexpert.es/media/amasty/webp/catalog/product/cache/3fba745dcec88e97bfe808bedc471260/R/E/REPLICA_AEG_AK_LCT_AK-MOE_NEGRA_01_jpeg.webp'
    },
    {
    name: 'replica muelle cerrojo awp well mb08d negro',
    price: '239,99 €',
    type: 'Sniper',
    stars: 'https://i.ibb.co/s9V1kNKP/Zysx-XOJIe-SBy-copia.png',
    reviews: '26',
    seller: 'hobbyexpert',
    link: 'https://www.hobbyexpert.es/replica-muelle-cerrojo-awp-well-mb08d-negro',
    image: 'https://www.hobbyexpert.es/media/amasty/webp/catalog/product/cache/3fba745dcec88e97bfe808bedc471260/R/E/REPLICA_MUELLE_CERROJO_AWP_WELL_MB08D_NEGRO001_jpeg.webp'
    },
    {
    name: 'replica muelle cerrojo well mb4411d verde od',
    price: '239,99 €',
    type: 'Sniper',
    stars: 'https://i.ibb.co/s9V1kNKP/Zysx-XOJIe-SBy-copia.png',
    reviews: 1,
    seller: 'hobbyexpert',
    link: 'https://www.hobbyexpert.es/replica-muelle-cerrojo-well-mb4411d-verde-od',
    image: 'https://www.hobbyexpert.es/media/amasty/webp/catalog/product/cache/3fba745dcec88e97bfe808bedc471260/R/E/REPLICA_MUELLE_CERROJO_WELL_MB4411D_VERDE_OD_OK_01_jpeg.webp'
    },
    {
    name: 'replica co2 pistola hi-capa secutor ludus vi negra',
    price: '118,99 €',
    type: 'Pistolas',
    stars: 'https://i.ibb.co/s9V1kNKP/Zysx-XOJIe-SBy-copia.png',
    reviews: 4,
    seller: 'hobbyexpert',
    link: 'https://www.hobbyexpert.es/replica-co2-pistola-hi-capa-secutor-ludus-vi-negra',
    image: 'https://www.hobbyexpert.es/media/amasty/webp/catalog/product/cache/cb4a6b3184aee87fe15ef4e8b97bd9d9/R/E/REPLICA_PISTOLA_CO2_HICAPA_SECUTOR_LUDUS_VI_NEGRA_01_jpeg.webp'
    },
    {
    name: 'replica aeg lmg m249 a&k mk2 full metal negra',
    price: '469,99 €',
    type: 'Apoyo (LMG)',
    stars: 'https://i.ibb.co/s9V1kNKP/Zysx-XOJIe-SBy-copia.png',
    reviews: '6',
    seller: 'hobbyexpert',
    link: 'https://www.hobbyexpert.es/replica-aeg-lmg-m249-a-k-mk2-full-metal-negra',
    image: 'https://www.hobbyexpert.es/media/amasty/webp/catalog/product/cache/3fba745dcec88e97bfe808bedc471260/R/E/REPLICA_AEG_M249_A-K_MK2_FULL_METAL_NEGRA_01_jpeg.webp'
    },
    {
    name: 'replica aeg dmr cyma m14 cm.032w imitacion madera',
    price: '188,99 €',
    type: 'Tirador Selecto (DMR)',
    stars: 'https://i.ibb.co/s9V1kNKP/Zysx-XOJIe-SBy-copia.png',
    reviews: '5',
    seller: 'hobbyexpert',
    link: 'https://www.hobbyexpert.es/replica-aeg-dmr-cyma-m14-cm-032w-imitacion-madera',
    image: 'https://www.hobbyexpert.es/media/amasty/webp/catalog/product/cache/3fba745dcec88e97bfe808bedc471260/R/E/REPLICA_AEG_DMR_CYMA_M14_CM_032W_IMITACION_MADERA_01_3_jpeg.webp'
    },

];

const section1 = document.createElement('section');
document.body.appendChild(section1);
section1.classList.add('filter');
const section2 = document.createElement('section');
document.body.appendChild(section2);
section2.classList.add('products');

document.querySelector('.filter').innerHTML = `
<div class="filter-title">
    <h2>Categoría</h2>
</div>
<div class="filter-options">
    <ul>
        <li class="filter-option"><a href="https://www.hobbyexpert.es/replicas-de-airsoft" rel="noopener">Todas</a></li>
        <li class="filter-option"><a href="https://www.hobbyexpert.es/replicas-de-airsoft/fusiles-de-asalto-airsoft" rel="noopener">Fusiles de Asalto</a></li>
        <li class="filter-option"><a href="https://www.hobbyexpert.es/replicas-de-airsoft/pistolas-de-airsoft" rel="noopener">Pistolas</a></li>
        <li class="filter-option"><a href="https://www.hobbyexpert.es/replicas-de-airsoft/subfusiles-airsoft" rel="noopener">Subfusiles</a></li>
        <li class="filter-option"><a href="https://www.hobbyexpert.es/replicas-de-airsoft/rifles-de-francotirador-airsoft" rel="noopener">Sniper</a></li>
        <li class="filter-option"><a href="https://www.hobbyexpert.es/replicas-de-airsoft/apoyo-airsoft" rel="noopener">Apoyo (LMG)</a></li>
        <li class="filter-option"><a href="https://www.hobbyexpert.es/replicas-de-airsoft/tirador-selecto-dmr-airsoft" rel="noopener">Tirador Selecto (DMR)</a></li>
    </ul>
</div>`

const div = document.createElement('div');
div.classList.add('products-grid');
document.querySelector('.products').appendChild(div);

products.forEach(product => {
    const article = document.createElement('article');
    article.classList.add('product');
    article.innerHTML = `
    <a href="${product.link}" rel="noopener">
                        <img src="${product.image}" alt="Imagen producto 1">
                    </a>
                    <div class="product-content">
                        <div class="review">
                            <img src="${product.stars}" alt="Puntuación del producto">
                            <a href="${product.link}#reviews" rel="noopener"><p>(${product.reviews})</p></a>
                        </div>
                        <a href="${product.link}" rel="noopener">
                            <p class="title">${product.name}</p>
                        </a>
                        <span class="price">${product.price}</span>
                        <button class="tocart">Comprar</button>
                    </div>`;
    document.querySelector('.products-grid').appendChild(article);
});