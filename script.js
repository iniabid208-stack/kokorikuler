// =============================
// DATA MAKANAN NUSANTARA
// =============================
const foods = {
    rawon: {
        title: "Rawon",
        image: "https://asset.kompas.com/crops/thcjUssQwIQ_z_wRh44WhIVQ2QQ=/0x0:1000x667/1200x800/data/photo/2022/03/05/622342e0eb0f5.jpg",
        region: "Jawa Timur",
        ingredients: [
            "Daging sapi",
            "Kluwek",
            "Bawang merah & bawang putih",
            "Serai, daun jeruk",
            "Garam & gula"
        ],
        steps: [
            "Rebus daging hingga empuk.",
            "Tumis bumbu halus dan kluwek.",
            "Masukkan tumisan ke dalam rebusan daging.",
            "Masak hingga kuah hitam pekat."
        ],
        lat: -7.95,
        lng: 112.62
    },
    soto: {
        title: "Soto Lamongan",
        image: "https://asset.kompas.com/crops/aejVVPsdwoduxukD323R3zPqeQQ=/85x119:884x652/1200x800/data/photo/2023/09/01/64f19940639d3.jpg",
        region: "Jawa Timur",
        ingredients: [
            "Ayam kampung",
            "Kunyit",
            "Serai",
            "Bawang merah dan bawang putih",
            "Jeruk nipis"
        ],
        steps: [
            "Rebus ayam hingga matang.",
            "Tumis bumbu halus hingga harum.",
            "Masukkan ke kuah rebusan.",
            "Sajikan dengan koya dan jeruk."
        ],
        lat: -7.11,
        lng: 112.42
    },
    sate: {
        title: "Sate Madura",
        image: "https://akcdn.detik.net.id/community/media/visual/2021/10/09/10-resep-sate-tradisional-ada-sate-madura-hingga-sate-lilit-bali-6_169.jpeg?w=700&q=90",
        region: "Jawa Timur",
        ingredients: [
            "Daging ayam",
            "Kacang tanah",
            "Kecap manis",
            "Bawang putih",
            "Cabai"
        ],
        steps: [
            "Haluskan bumbu kacang.",
            "Bakar sate hingga matang.",
            "Siram dengan bumbu kacang dan kecap."
        ],
        lat: -7.04,
        lng: 113.74
    },

    // =====================
    // Tambahan 10 makanan
    // =====================

    rendang: {
        title: "Rendang",
        image: "https://asset.kompas.com/crops/QsUYn6p5xK4DsivCrxa0_TXdjuk=/10x36:890x623/1200x800/data/photo/2023/03/25/641e5ef63dea4.jpg",
        region: "Sumatra Barat",
        ingredients: ["Daging sapi", "Santan", "Cabai", "Lengkuas", "Serai"],
        steps: [
            "Rebus daging dengan santan dan bumbu.",
            "Aduk hingga mengental.",
            "Masak sampai berwarna hitam kecoklatan."
        ],
        lat: -0.95,
        lng: 100.35
    },

    gudeg: {
        title: "Gudeg",
        image: "https://asset.kompas.com/crops/RKyE9n689Ni8jPjt-iO_1jFuV0w=/203x225:749x589/1200x800/data/photo/2022/12/09/6392a51cdec7d.jpg",
        region: "Jawa Tengah",
        ingredients: ["Nangka muda", "Santan", "Gula jawa", "Daun salam"],
        steps: [
            "Rebus nangka dengan bumbu.",
            "Tambahkan santan.",
            "Masak lama hingga meresap."
        ],
        lat: -7.80,
        lng: 110.36
    },

    pempek: {
        title: "Pempek",
        image: "https://akcdn.detik.net.id/community/media/visual/2024/05/07/ilustrasi-pempek_169.jpeg?w=700&q=90",
        region: "Sumatra Selatan",
        ingredients: ["Ikan giling", "Tepung sagu", "Cuko", "Bawang putih"],
        steps: [
            "Campur ikan dan sagu.",
            "Bentuk pempek dan rebus.",
            "Goreng dan sajikan dengan cuko."
        ],
        lat: -3.00,
        lng: 104.76
    },

    papeda: {
        title: "Papeda",
        image: "https://s.kaskus.id/images/2012/09/26/4664873_20120926081046.jpg",
        region: "Papua",
        ingredients: ["Sagu", "Air panas", "Ikan kuah kuning"],
        steps: [
            "Masak sagu dengan air panas.",
            "Aduk hingga mengental.",
            "Sajikan dengan ikan kuah kuning."
        ],
        lat: -2.54,
        lng: 140.70
    },

    coto: {
        title: "Coto Makassar",
        image: "https://asset.kompas.com/crops/zAJSjgJEPVVmDrApNrdSlNxzRvo=/138x48:936x580/1200x800/data/photo/2024/03/17/65f6c7ff27351.jpg",
        region: "Sulawesi Selatan",
        ingredients: ["Jeroan sapi", "Rempah khas", "Kaldu", "Bawang goreng"],
        steps: [
            "Rebus daging dan jeroan.",
            "Masukkan bumbu rempah.",
            "Sajikan dengan ketupat."
        ],
        lat: -5.14,
        lng: 119.41
    },

    betutu: {
        title: "Ayam Betutu",
        image: "https://asset.kompas.com/crops/rFKVX6-b46rsE8OY6hLy2yGLRCA=/0x0:1848x1232/1200x800/data/photo/2025/05/21/682d1c645c4bb.jpg",
        region: "Bali",
        ingredients: ["Ayam utuh", "Bumbu genep", "Santan", "Cabai"],
        steps: [
            "Lumuri ayam dengan bumbu.",
            "Kukus lalu panggang.",
            "Sajikan dengan sambal matah."
        ],
        lat: -8.45,
        lng: 115.09
    },

    pecel: {
        title: "Pecel Madiun",
        image: "https://cdn0-production-images-kly.akamaized.net/uFni0CrVOOEVXPlfv8zg4ZhBX7o=/640x640/smart/filters:quality(75):strip_icc()/kly-media-production/medias/5347724/original/003956200_1757731932-Gemini_Generated_Image_ckz5packz5packz5.jpg",
        region: "Jawa Timur",
        ingredients: ["Sayuran rebus", "Sambal kacang", "Jeruk limau"],
        steps: [
            "Rebus sayuran.",
            "Haluskan bumbu kacang.",
            "Campur dan sajikan."
        ],
        lat: -7.63,
        lng: 111.52
    },

    rujak: {
        title: "Rujak Cingur",
        image: "https://akcdn.detik.net.id/community/media/visual/2023/08/13/resep-rujak-cingur-surabaya_169.jpeg?w=700&q=90",
        region: "Jawa Timur",
        ingredients: ["Cingur", "Sambal petis", "Tahu", "Sayuran"],
        steps: [
            "Potong bahan.",
            "Buat sambal petis.",
            "Campur semua bahan."
        ],
        lat: -7.25,
        lng: 112.75
    },

    lontong: {
        title: "Lontong Balap",
        image: "https://cdn1-production-images-kly.akamaized.net/nkLY3gBag_vpGiH-f744znJAZjI=/1280x720/smart/filters:quality(75):strip_icc()/kly-media-production/medias/3911641/original/057400100_1642852335-WhatsApp_Image_2022-01-22_at_19.40.57.jpeg",
        region: "Jawa Timur",
        ingredients: ["Lontong", "Tauge", "Bawang goreng", "Sambal"],
        steps: [
            "Siapkan lontong dan tauge.",
            "Tumis bumbu sambal.",
            "Sajikan dengan taburan bawang goreng."
        ], 
        lat: -7.45,
        lng: 112.70
    },

    karedok: {
        title: "Karedok",
        image: "https://asset.kompas.com/crops/4KVfmIfHJuDVGVZjcMQgFDZLZGM=/0x5:1000x672/1200x800/data/photo/2021/05/15/609f4eb405950.jpg",
        region: "Jawa Barat",
        ingredients: ["Sayuran segar", "Sambal kacang", "Krupuk"],
        steps: [
            "Cuci dan potong sayuran.",
            "Haluskan bumbu kacang.",   
            "Campur dan sajikan dengan krupuk."
        ],
        lat: -6.90,
        lng: 107.60
    },

    "krupuk pecel": {
        title: "krupuk pecel",
        image: "https://img.freepik.com/premium-photo/top-view-kerupuk-pecel-with-boiled-vegetable_511235-11326.jpg?w=2000",
        region: "Jawa Timur",
        ingredients: ["Krupuk", "Sambal pecel", "Sayuran"],
        steps: [
            "Goreng krupuk hingga mengembang.",
            "Siapkan sambal pecel.",
            "Sajikan krupuk dengan sambal dan sayuran."
        ],
        lat: -7.25,
        lng: 112.75
    },

    "soto banjarmasin": {
        title: "Soto Banjarmasin",
        image: "https://akcdn.detik.net.id/community/media/visual/2023/09/14/ilustrasi-soto-banjar_169.jpeg?w=700&q=90",
        region: "Kalimantan Selatan",
        ingredients: ["Daging sapi", "Bumbu soto", "Santan", "Bawang goreng"],
        steps: [
            "Rebus daging hingga empuk.",
            "Masukkan bumbu soto dan santan.",
            "Sajikan dengan taburan bawang goreng."
        ],
        lat: -3.32,
        lng: 114.59
    },

    "iwak pakasi": {
        title: "Iwak Pakasi",
        image: "https://image.idntimes.com/post/20231230/1280px-iwak-pakasam-basanga-59f506aa441e3192bb4237a4e87b2a36-b6f0fb29122c542ca9a5418a039504bb.jpg?tr=w-1200,f-webp,q-75&width=1200&format=webp&quality=75",  
        region: "Kalimantan Tengah",
        ingredients: ["Ikan air tawar", "Bumbu kuning", "Daun kemangi"],
        steps: [
            "Bersihkan ikan dan lumuri bumbu kuning.",
            "Bakar ikan hingga matang.",
            "Sajikan dengan daun kemangi."
        ],
        lat: -2.22,
        lng: 113.91
    },

    "ayam cincane": {
        title: "Ayam Cincane",
        image: "https://asset.kompas.com/crops/X0SVfs2O81KaE0TGgOIZhhN166w=/0x65:1569x1111/1200x800/data/photo/2019/04/25/458576144.jpg",   
        region: "Kalimantan Timur",
        ingredients: ["Ayam kampung", "Bumbu cincane", "Santan"],
        steps: [
            "Rebus ayam dengan bumbu cincane.",
            "Tambahkan santan dan masak hingga meresap.",
            "Sajikan hangat."
        ],
        lat: -0.50,
        lng: 117.15
    },

    "jepa": {
        title: "Jepa",
        image: "https://dimensiindonesia.com/wp-content/uploads/2025/07/Jepa-Mandar.jpeg",   
        region: "Nusa Tenggara Timur",
        ingredients: ["Jagung", "Kelapa parut", "Gula merah"],
        steps: [    
            "Parut jagung dan campur dengan kelapa.",
            "Bentuk adonan dan kukus.",
            "Sajikan dengan taburan gula merah."
        ],
        lat: -8.65,
        lng: 124.20     
        
    },
    
    "nasi lapolo": {
        title: "Nasi Lapolo",
        image: "https://tradisikuliner.com/wp-content/uploads/2025/10/095578100_1713767297-shutterstock_3418881.webp",   
        region: "Ambon, Maluku",
        ingredients: ["Nasi", "Ikan teri", "Sambal tomat"],
        steps: [   
            "Campur nasi dengan ikan teri.",    
            "Siapkan sambal tomat.",
            "Sajikan nasi dengan sambal."
        ],
        lat: -8.65,
        lng: 116.10 
    },

    "gohu ikan": {
        title: "Gohu Ikan",
        image: "https://hypeabis.id/assets/content/gohu_202507231534001753259640_crop.jpg",   
        region: "Maluku Utara",
        ingredients: ["Ikan segar", "Bumbu gohu", "Jeruk nipis"],
        steps: [    
            "Iris ikan segar tipis-tipis.",   
            "Campur dengan bumbu gohu dan jeruk nipis.",
            "Sajikan segar."
        ],
        lat: 0.50,
        lng: 127.35 
    }   
};


// =====================================
// GENERATE CARD MAKANAN KE HALAMAN
// =====================================
const foodContainer = document.querySelector(".food-container");
foodContainer.innerHTML = "";

Object.keys(foods).forEach(key => {
    const f = foods[key];

    const card = `
        <div class="food-card" data-aos="fade-up">
            <img src="${f.image}">
            <h3>${f.title}</h3>
            <p>${f.region}</p>
            <button class="detail-btn" onclick="openModal('${key}')">Detail</button>
        </div>
    `;

    foodContainer.innerHTML += card;
});


// =====================================
// MODAL POPUP FUNCTION
// =====================================
function openModal(foodKey) {
    const food = foods[foodKey];

    document.getElementById("modalTitle").innerText = food.title;
    document.getElementById("modalImage").src = food.image;
    document.getElementById("modalRegion").innerText = food.region;

    // Ingredients
    const ingList = document.getElementById("modalIngredients");
    ingList.innerHTML = "";
    food.ingredients.forEach(i => {
        ingList.innerHTML += `<li>${i}</li>`;
    });

    // Steps
    const stepList = document.getElementById("modalSteps");
    stepList.innerHTML = "";
    food.steps.forEach(s => {
        stepList.innerHTML += `<li>${s}</li>`;
    });

    document.getElementById("foodModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("foodModal").style.display = "none";
}


// =====================================
// SEARCH FUNCTION
// =====================================
function searchFood() {
    const input = document.getElementById("searchInput").value.toLowerCase();
    const prov = document.getElementById("filterProvinsi").value.toLowerCase();

    foodContainer.innerHTML = "";

    Object.keys(foods).forEach(key => {
        const f = foods[key];
        if (
            f.title.toLowerCase().includes(input) &&
            f.region.toLowerCase().includes(prov)
        ) {
            foodContainer.innerHTML += `
                <div class="food-card" data-aos="fade-up">
                    <img src="${f.image}">
                    <h3>${f.title}</h3>
                    <p>${f.region}</p>
                    <button class="detail-btn" onclick="openModal('${key}')">Detail</button>
                </div>`;
        }
    });
}


// =====================================
// LEAFLET MAP
// =====================================
var map = L.map('foodMap').setView([-2, 118], 5);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18
}).addTo(map);

// Tambah marker semua makanan
Object.keys(foods).forEach(key => {
    const f = foods[key];

    L.marker([f.lat, f.lng])
        .addTo(map)
        .bindPopup(`
            <b>${f.title}</b><br>
            <img src="${f.image}" width="120"><br>
            Asal: ${f.region}<br><br>
            <button onclick="openModal('${key}')">Detail</button>
        `);
});
