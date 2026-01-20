const countryData = {
    // --- EUROPE ---
    "uk": {
        flag: "🇬🇧", greeting: "Hello / Good Morning", food: "Tea, Fish and Chips, Roast Dinner.",
        manners: "Queueing is sacred. Frequent use of 'Please'.", capital: "London",
        desc: "Located in Northwest Europe, consisting of England, Scotland, Wales, and Northern Ireland.",
        gdp: "$3.5 Trillion", places: "Big Ben, Tower of London, Stonehenge.",
        currency: "Pound Sterling (£)", trivia: "The Queen does not have a passport.",
        lang: "English (Hello / Thank You)",
        festivals: "Christmas, Easter, Guy Fawkes Night (Bonfire Night), Wimbledon.",
        dress: "<b>Casual:</b> Jeans/T-shirts. <b>Formal:</b> Suits. <b>Religious:</b> Modest attire in churches."
    },
    "france": {
        flag: "🇫🇷", greeting: "Bonjour", food: "Baguette, Cheese, Wine.",
        manners: "Greet shopkeepers. Cheek kissing.", capital: "Paris",
        desc: "Located in Western Europe, famous for medieval cities and alpine villages.",
        gdp: "$3.1 Trillion", places: "Eiffel Tower, Louvre Museum, Versailles.",
        currency: "Euro (€)", trivia: "France is the most visited country in the world.",
        lang: "French: Bonjour (Hello) / Merci (Thanks)",
        festivals: "Bastille Day (July 14), Cannes Film Festival, Tour de France.",
        dress: "<b>Style:</b> Chic & understated. <b>No-Go:</b> Workout clothes in city centers."
    },
    "germany": {
        flag: "🇩🇪", greeting: "Guten Tag", food: "Sausages (Wurst), Bread, Beer.",
        manners: "Punctuality is critical. Address by title.", capital: "Berlin",
        desc: "A key Central European country known for forests and rivers.",
        gdp: "$4.5 Trillion", places: "Brandenburg Gate, Neuschwanstein Castle.",
        currency: "Euro (€)", trivia: "There are over 1,000 types of sausages in Germany.",
        lang: "German: Hallo (Hello) / Danke (Thanks)",
        festivals: "Oktoberfest, Christmas Markets (Weihnachtsmarkt), Berlin Film Festival.",
        dress: "<b>Business:</b> Conservative suits. <b>Traditional:</b> Lederhosen/Dirndl (Bavaria)."
    },
    "italy": {
        flag: "🇮🇹", greeting: "Ciao / Buongiorno", food: "Pasta, Pizza, Espresso.",
        manners: "Dress nicely (La bella figura).", capital: "Rome",
        desc: "A European country with a long Mediterranean coastline.",
        gdp: "$2.3 Trillion", places: "Colosseum, Venice Canals, Pisa.",
        currency: "Euro (€)", trivia: "Italy has the most UNESCO World Heritage sites.",
        lang: "Italian: Ciao (Hi) / Grazie (Thanks)",
        festivals: "Carnevale (Venice), Easter, Ferragosto.",
        dress: "<b>Rule:</b> 'La Bella Figura' (look good). <b>Church:</b> Shoulders/knees covered."
    },
    "spain": {
        flag: "🇪🇸", greeting: "Hola", food: "Tapas, Paella. Late dinner.",
        manners: "Siesta time respected. Two kisses.", capital: "Madrid",
        desc: "Located on Europe's Iberian Peninsula.",
        gdp: "$1.6 Trillion", places: "Sagrada Familia, Alhambra, Ibiza.",
        currency: "Euro (€)", trivia: "The anthem of Spain has no words.",
        lang: "Spanish: Hola (Hello) / Gracias (Thanks)",
        festivals: "La Tomatina, Running of the Bulls, Semana Santa.",
        dress: "<b>Summer:</b> Light fabrics. <b>Religious:</b> Modest dress essential."
    },
    "russia": {
        flag: "🇷🇺", greeting: "Zdravstvuyte", food: "Borsch, Pelmeni, Vodka.",
        manners: "Don't smile at strangers. Remove shoes.", capital: "Moscow",
        desc: "The world's largest country, spanning Europe and Asia.",
        gdp: "$2.0 Trillion", places: "Red Square, Kremlin, Lake Baikal.",
        currency: "Ruble (₽)", trivia: "Russia has 11 time zones.",
        lang: "Russian: Privet (Hi) / Spasibo (Thanks)",
        festivals: "Victory Day (May 9), Maslenitsa, New Year (biggest holiday).",
        dress: "<b>Winter:</b> Heavy coats/furs. <b>Church:</b> Women often cover heads."
    },
    "turkey": {
        flag: "🇹🇷", greeting: "Merhaba", food: "Kebabs, Baklava, Tea.",
        manners: "Hospitality is key. Elders pay.", capital: "Ankara",
        desc: "A transcontinental country straddling Asia and Europe.",
        gdp: "$1.1 Trillion", places: "Hagia Sophia, Cappadocia, Blue Mosque.",
        currency: "Lira (₺)", trivia: "Istanbul is the only city built on two continents.",
        lang: "Turkish: Merhaba (Hello) / Tesekkurler (Thanks)",
        festivals: "Ramadan, Republic Day, Whirling Dervishes Festival.",
        dress: "<b>City:</b> Modern western. <b>Mosque:</b> Shoes off, women cover hair."
    },

    // --- ASIA ---
    "china": {
        flag: "🇨🇳", greeting: "Ni Hao (你好)", food: "Chopsticks essential. Tea.",
        manners: "Filial piety. Refuse gifts 3 times.", capital: "Beijing",
        desc: "A populous East Asian country with a vast landscape.",
        gdp: "$18.5 Trillion", places: "Great Wall, Forbidden City, Terracotta Army.",
        currency: "Renminbi / Yuan (¥)", trivia: "Paper money was invented here.",
        lang: "Mandarin: Ni Hao (Hello) / Xie Xie (Thanks)",
        festivals: "Chinese New Year (Spring Festival), Mid-Autumn Festival, Dragon Boat Festival.",
        dress: "<b>General:</b> Conservative/Smart casual. Avoid white (mourning) at weddings."
    },
    "japan": {
        flag: "🇯🇵", greeting: "Konnichiwa", food: "Sushi, Ramen. Slurping ok.",
        manners: "Bowing is key. Silence on trains.", capital: "Tokyo",
        desc: "An island nation in the Pacific known for dense cities.",
        gdp: "$4.1 Trillion", places: "Mount Fuji, Kyoto Temples, Tokyo Tower.",
        currency: "Yen (¥)", trivia: "There are more pets than children in Japan.",
        lang: "Japanese: Konnichiwa (Hello) / Arigato (Thanks)",
        festivals: "Cherry Blossom (Hanami), Gion Matsuri, Obon.",
        dress: "<b>Work:</b> Dark suits. <b>Home/Ryokan:</b> Remove shoes, wear provided slippers."
    },
    "india": {
        flag: "🇮🇳", greeting: "Namaste", food: "Right hand only. Spices.",
        manners: "Guest is God. Remove shoes.", capital: "New Delhi",
        desc: "A massive South Asian country with diverse terrain.",
        gdp: "$3.9 Trillion", places: "Taj Mahal, Varanasi, Jaipur.",
        currency: "Rupee (₹)", trivia: "Chess was invented in India.",
        lang: "Hindi: Namaste (Hello) / Dhanyavaad (Thanks)",
        festivals: "Diwali (Lights), Holi (Colors), Eid, Christmas.",
        dress: "<b>Traditional:</b> Sari/Kurta. <b>General:</b> Modest (cover knees/shoulders)."
    },
    "thailand": {
        flag: "🇹🇭", greeting: "Sawasdee", food: "Pad Thai, Curry.",
        manners: "Respect the King. No head touching.", capital: "Bangkok",
        desc: "Known for tropical beaches and palaces.",
        gdp: "$500 Billion", places: "Grand Palace, Phi Phi Islands.",
        currency: "Baht (฿)", trivia: "It is illegal to step on money.",
        lang: "Thai: Sawasdee (Hello) / Khap Khun (Thanks)",
        festivals: "Songkran (Water Festival), Loi Krathong (Lanterns).",
        dress: "<b>Temple:</b> Strict modesty (no shorts). <b>Beach:</b> Swimwear only on beach."
    },
    "south korea": {
        flag: "🇰🇷", greeting: "Annyeonghaseyo", food: "Kimchi, BBQ. Metal sticks.",
        manners: "Respect elders. Two hands receive.", capital: "Seoul",
        desc: "An East Asian nation on the Korean Peninsula.",
        gdp: "$1.7 Trillion", places: "Gyeongbokgung Palace, Jeju Island.",
        currency: "Won (₩)", trivia: "You are considered 1 year old when born.",
        lang: "Korean: Annyeong (Hello) / Gamsahamnida (Thanks)",
        festivals: "Seollal (Lunar New Year), Chuseok (Harvest).",
        dress: "<b>Style:</b> Trendy & well-groomed. <b>Formal:</b> Suits for business."
    },
    "vietnam": {
        flag: "🇻🇳", greeting: "Xin Chao", food: "Pho, Banh Mi.",
        manners: "Eldest eats first. No PDA.", capital: "Hanoi",
        desc: "Known for beaches, rivers, and pagodas.",
        gdp: "$430 Billion", places: "Ha Long Bay, Hoi An, Cu Chi Tunnels.",
        currency: "Dong (₫)", trivia: "World's 2nd largest coffee producer.",
        lang: "Vietnamese: Xin Chao (Hello) / Cam On (Thanks)",
        festivals: "Tet (Lunar New Year), Mid-Autumn Festival.",
        dress: "<b>General:</b> Casual/Conservative. Avoid revealing clothes in rural areas."
    },

    // --- MIDDLE EAST & AFRICA ---
    "dubai": {
        flag: "🇦🇪", greeting: "As-salam alaykum", food: "Dates, Arabic Coffee.",
        manners: "Modesty in dress. Right hand.", capital: "Dubai",
        desc: "A city in the UAE known for luxury and architecture.",
        gdp: "$500 Billion", places: "Burj Khalifa, Palm Jumeirah.",
        currency: "Dirham (AED)", trivia: "Police cars include Ferraris.",
        lang: "Arabic: Marhaba (Hello) / Shukran (Thanks)",
        festivals: "Ramadan, Eid Al Fitr, Dubai Shopping Festival.",
        dress: "<b>Public:</b> Shoulders/knees covered. <b>Beach:</b> Swimwear allowed at beach clubs."
    },
    "uae": {
        flag: "🇦🇪", greeting: "As-salam alaykum", food: "Dates, Arabic Coffee.",
        manners: "Modesty in dress. Right hand.", capital: "Abu Dhabi",
        desc: "A country on the Persian Gulf.",
        gdp: "$500 Billion", places: "Sheikh Zayed Mosque, Ferrari World.",
        currency: "Dirham (AED)", trivia: "The UAE has a Minister for AI.",
        lang: "Arabic: Marhaba (Hello) / Shukran (Thanks)",
        festivals: "National Day, Ramadan, Eid.",
        dress: "<b>Strict Modesty:</b> Especially in traditional areas/mosques."
    },
    "egypt": {
        flag: "🇪🇬", greeting: "As-salam alaykum", food: "Koshary, Falafel.",
        manners: "Conservative dress. Tipping.", capital: "Cairo",
        desc: "Located in Northeast Africa, linking to Middle East.",
        gdp: "$400 Billion", places: "Pyramids of Giza, Sphinx, Luxor.",
        currency: "Egyptian Pound (E£)", trivia: "365-day calendar invented here.",
        lang: "Arabic: Salam (Hello) / Shukran (Thanks)",
        festivals: "Ramadan, Sham El Nessim (Spring).",
        dress: "<b>Conservative:</b> Cover arms/legs. Women often cover hair in mosques."
    },
    "south africa": {
        flag: "🇿🇦", greeting: "Sawubona", food: "Braai (BBQ), Biltong.",
        manners: "Diverse greetings. Respect elders.", capital: "Pretoria",
        desc: "A country on the southernmost tip of Africa.",
        gdp: "$400 Billion", places: "Table Mountain, Kruger Park.",
        currency: "Rand (R)", trivia: "Has 11 official languages.",
        lang: "Multi: Hello / Howz't / Sawubona",
        festivals: "Heritage Day (Braai Day), Cape Town Jazz Festival.",
        dress: "<b>Casual:</b> Smart casual is standard. Comfortable shoes for outdoors."
    },
    "saudi arabia": {
        flag: "🇸🇦", greeting: "As-salam alaykum", food: "Kabsa. No pork/alcohol.",
        manners: "Strict segregation. Prayer times.", capital: "Riyadh",
        desc: "A desert country encompassing most of Arabian Peninsula.",
        gdp: "$1.1 Trillion", places: "Mecca, Al Ula, Red Sea Coast.",
        currency: "Riyal (SAR)", trivia: "No permanent rivers.",
        lang: "Arabic: Salam (Hello) / Shukran (Thanks)",
        festivals: "Eid Al Fitr, Eid Al Adha, Janadriyah Festival.",
        dress: "<b>Strict:</b> Abaya for women (traditionally). Modest for men (no shorts)."
    },

    // --- AMERICAS ---
    "usa": {
        flag: "🇺🇸", greeting: "Hello / Hi", food: "Burgers, BBQ. Tipping.",
        manners: "Individualism. Personal space.", capital: "Washington",
        desc: "A country of 50 states covering North America.",
        gdp: "$28.0 Trillion", places: "Statue of Liberty, Grand Canyon.",
        currency: "US Dollar ($)", trivia: "The flag was designed by a student.",
        lang: "English (Hello / Thanks)",
        festivals: "Thanksgiving, 4th of July, Halloween.",
        dress: "<b>Casual:</b> Jeans/T-shirts. <b>Work:</b> Business Casual."
    },
    "canada": {
        flag: "🇨🇦", greeting: "Hello / Bonjour", food: "Poutine, Maple Syrup.",
        manners: "Extremely polite. Apologize often.", capital: "Ottawa",
        desc: "A North American country stretching to the Arctic.",
        gdp: "$2.1 Trillion", places: "Niagara Falls, Banff, CN Tower.",
        currency: "Canadian Dollar (C$)", trivia: "More lakes than rest of world combined.",
        lang: "English / French",
        festivals: "Canada Day, Calgary Stampede, Winterlude.",
        dress: "<b>Practical:</b> Warm layers for winter. Casual otherwise."
    },
    "mexico": {
        flag: "🇲🇽", greeting: "Hola", food: "Tacos, Mole.",
        manners: "Close distance. 'Provecho'.", capital: "Mexico City",
        desc: "A country between the U.S. and Central America.",
        gdp: "$1.8 Trillion", places: "Chichen Itza, Cancun, Tulum.",
        currency: "Peso ($)", trivia: "Mexico City is sinking.",
        lang: "Spanish: Hola (Hello) / Gracias (Thanks)",
        festivals: "Day of the Dead (Dia de los Muertos), Independence Day.",
        dress: "<b>City:</b> Smart casual. <b>Coastal:</b> Relaxed/Beachwear."
    },
    "brazil": {
        flag: "🇧🇷", greeting: "Olá", food: "Feijoada. Churrasco.",
        manners: "Touchy/feely. Flexible time.", capital: "Brasilia",
        desc: "A vast South American country, Amazon to Iguaçu.",
        gdp: "$2.2 Trillion", places: "Christ the Redeemer, Copacabana.",
        currency: "Real (R$)", trivia: "Largest coffee producer.",
        lang: "Portuguese: Olá (Hello) / Obrigado (Thanks)",
        festivals: "Carnival (Rio), Festa Junina.",
        dress: "<b>Casual:</b> Light fabrics. <b>Beach:</b> Swimwear is small/fashionable."
    },
    "argentina": {
        flag: "🇦🇷", greeting: "Hola", food: "Asado (Steak), Mate.",
        manners: "Single cheek kiss. Late dinner.", capital: "Buenos Aires",
        desc: "A massive South American nation.",
        gdp: "$600 Billion", places: "Perito Moreno, Iguazu Falls.",
        currency: "Peso ($)", trivia: "Can't name children 'Messi'.",
        lang: "Spanish: Hola (Hello) / Gracias (Thanks)",
        festivals: "Tango Festival, Vendimia (Grape Harvest).",
        dress: "<b>Style:</b> European influence (smart). <b>Evening:</b> Dress up for dinner."
    },

    // --- OCEANIA ---
    "australia": {
        flag: "🇦🇺", greeting: "G'day Mate", food: "Vegemite, BBQ.",
        manners: "Egalitarian. Sit in front of taxi.", capital: "Canberra",
        desc: "Contintent and country.",
        gdp: "$1.7 Trillion", places: "Opera House, Great Barrier Reef.",
        currency: "Australian Dollar (A$)", trivia: "More kangaroos than humans.",
        lang: "English (G'day / Ta)",
        festivals: "Australia Day, Sydney Mardi Gras, Melbourne Cup.",
        dress: "<b>Casual:</b> Shorts/thongs (flip-flops). <b>Sun Smart:</b> Hats/Sunscreen."
    },
    "new zealand": {
        flag: "🇳🇿", greeting: "Kia Ora", food: "Lamb, Hangi.",
        manners: "Friendly. Respect Maori.", capital: "Wellington",
        desc: "Island country in SW Pacific.",
        gdp: "$250 Billion", places: "Hobbiton, Milford Sound.",
        currency: "NZ Dollar ($)", trivia: "No part is >128km from sea.",
        lang: "English / Maori (Kia Ora)",
        festivals: "Waitangi Day, Matariki (Maori New Year).",
        dress: "<b>Casual:</b> Practical for outdoors. Bare feet common in some casual settings."
    }
};

const cityMapping = {
    "london": "uk", "paris": "france", "berlin": "germany", "rome": "italy",
    "tokyo": "japan", "beijing": "china", "delhi": "india", "new york": "usa",
    "dubai": "dubai", "sydney": "australia", "toronto": "canada",
    "bangkok": "thailand", "seoul": "south korea", "moscow": "russia",
    "cairo": "egypt", "istanbul": "turkey", "rio": "brazil"
};

let map;
let marker;

document.addEventListener('DOMContentLoaded', () => {
    map = L.map('map').setView([20, 0], 2);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '&copy; OpenStreetMap' }).addTo(map);

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => entry.isIntersecting && entry.target.classList.add('visible'));
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(card => observer.observe(card));

    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', function (e) {
            e.preventDefault();
            const t = document.querySelector(this.getAttribute('href'));
            if (t) t.scrollIntoView({ behavior: 'smooth' });
        });
    });

    const searchBtn = document.getElementById('search-btn');
    const searchInput = document.getElementById('country-search');
    const resultsContainer = document.getElementById('search-results');
    const errorDiv = document.getElementById('error-message');

    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });

    async function handleSearch() {
        let query = searchInput.value.trim().toLowerCase();
        if (!query) return;

        resultsContainer.style.display = 'none';
        errorDiv.style.display = 'none';
        document.getElementById('weather-display').innerHTML = 'Loading...';

        if (cityMapping[query]) query = cityMapping[query];

        const country = countryData[query];

        if (country) {
            displayCulture(country, query);
            resultsContainer.style.display = 'block';

            try {
                const searchTerm = searchInput.value.trim();
                const location = cityMapping[searchTerm.toLowerCase()] ? searchTerm : country.capital;
                await updateMapAndWeather(location);
            } catch (err) {
                console.error(err);
                document.getElementById('weather-display').innerHTML = 'Unavailable';
            }
        } else {
            errorDiv.innerHTML = `<b>Not Found!</b><br>Try "France", "Japan", "Brazil"...`;
            errorDiv.style.display = 'block';
        }
    }

    function displayCulture(data, countryName) {
        const displayName = countryName.charAt(0).toUpperCase() + countryName.slice(1);
        document.getElementById('location-description').textContent = data.desc;

        const html = `
            <div style="text-align:center; font-size: 1.2rem; margin-bottom: 1rem; color: #e67e22;">
                <b>Etiquette for ${displayName.toUpperCase()}</b>
            </div>
            
            <div class="grid-2-inner-mobile">
                <div class="fact-item"><span class="fact-icon">🗣️</span> <div><b>Greeting / Lang:</b><br>${data.lang}</div></div>
                <div class="fact-item"><span class="fact-icon">🍜</span> <div><b>Food:</b><br>${data.food}</div></div>
                <div class="fact-item"><span class="fact-icon">🙏</span> <div><b>Manners:</b><br>${data.manners}</div></div>
                <div class="fact-item"><span class="fact-icon">📍</span> <div><b>Capital:</b><br>${data.capital} ${data.flag}</div></div>
                
                <!-- NEW SECTIONS -->
                <div class="fact-item"><span class="fact-icon">🎭</span> <div><b>Festivals:</b><br>${data.festivals}</div></div>
                <div class="fact-item"><span class="fact-icon">👔</span> <div><b>Dress Code:</b><br>${data.dress}</div></div>
            </div>

            <hr style="border: 0; border-top: 1px dashed #ccc; margin: 15px 0;">

            <h4 style="color: #2c3e50; margin-bottom: 10px;">🧠 Quick Knowledge Board</h4>
            <div style="background: #f1f8ff; padding: 15px; border-radius: 10px; border: 1px solid #d1e7dd;">
                <div class="fact-item"><span class="fact-icon">💰</span> <div><b>Currency:</b><br>${data.currency}</div></div>
                <div class="fact-item"><span class="fact-icon">💡</span> <div><b>Did You Know?</b><br><em>"${data.trivia}"</em></div></div>
                <div class="fact-item"><span class="fact-icon">📈</span> <div><b>Economy (GDP):</b><br>${data.gdp}</div></div>
                <div class="fact-item"><span class="fact-icon">📸</span> <div><b>Must Visit:</b><br>${data.places}</div></div>
            </div>
        `;
        document.getElementById('culture-display').innerHTML = html;
    }

    async function updateMapAndWeather(city) {
        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`;
        const geoRes = await fetch(geoUrl);
        const geoData = await geoRes.json();

        if (!geoData.results || geoData.results.length === 0) {
            document.getElementById('weather-display').innerHTML = 'Loc Not Found';
            return;
        }

        const { latitude, longitude, name, country } = geoData.results[0];

        map.setView([latitude, longitude], 4);
        if (marker) map.removeLayer(marker);
        marker = L.marker([latitude, longitude]).addTo(map).bindPopup(`<b>${name}</b><br>${country}`).openPopup();

        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
        const weatherRes = await fetch(weatherUrl);
        const weatherData = await weatherRes.json();

        const temp = weatherData.current_weather.temperature;
        const code = weatherData.current_weather.weathercode;

        // Basic mapping
        let emoji = "⛅";
        if (code <= 1) emoji = "☀️";
        else if (code <= 3) emoji = "☁️";
        else if (code <= 60) emoji = "🌧️";
        else emoji = "⛈️";

        document.getElementById('weather-display').innerHTML = `
            <div class="weather-temp">${emoji} ${temp}°C</div>
            <p>Condition in <b>${name}</b></p>
        `;
    }
});
