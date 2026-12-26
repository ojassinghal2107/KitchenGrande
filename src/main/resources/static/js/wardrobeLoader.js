document.addEventListener('DOMContentLoaded', () => {
    const loadWardrobesBtn = document.getElementById('loadWardrobesBtn');
    const cardsArea = document.getElementById('wardrobes-cards-area');
    const containerSection = document.getElementById('wardrobes-container');

    if (!loadWardrobesBtn || !cardsArea || !containerSection) return;

    loadWardrobesBtn.addEventListener('click', () => {
        loadWardrobesBtn.disabled = true;
        loadWardrobesBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status"></span> Loading...';

        containerSection.classList.remove('d-none');
        cardsArea.innerHTML = '<div class="col-12 text-center py-5"><div class="spinner-border" style="color:#c9a84c;" role="status"></div><p class="mt-3" style="font-family:\'Montserrat\',sans-serif;font-size:0.78rem;color:rgba(10,22,40,0.4);">Fetching wardrobe designs...</p></div>';

        fetch('/wardrobes')
            .then(response => {
                if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
                return response.json();
            })
            .then(wardrobes => {
                cardsArea.innerHTML = '';

                if (!wardrobes || wardrobes.length === 0) {
                    cardsArea.innerHTML = '<div class="col-12 text-center py-5"><p style="font-family:\'Cormorant Garamond\',serif;font-size:1.3rem;font-weight:300;color:rgba(10,22,40,0.35);">No wardrobe designs available right now.</p></div>';
                    return;
                }

                wardrobes.forEach(wardrobe => {
                    cardsArea.insertAdjacentHTML('beforeend', createWardrobeCard(wardrobe));
                });

                if (typeof AOS !== 'undefined') AOS.refresh();
            })
            .catch(error => {
                console.error('Error fetching wardrobes:', error);
                cardsArea.innerHTML = `<div class="col-12 text-center py-5"><p class="text-danger">Error loading designs. Please try again.</p></div>`;
                loadWardrobesBtn.disabled = false;
                loadWardrobesBtn.innerHTML = 'View Dream Designs';
            });
    });

    function createWardrobeCard(wardrobe) {
        const imageUrl = wardrobe.imageUrl
            ? (wardrobe.imageUrl.startsWith('/') ? wardrobe.imageUrl : '/' + wardrobe.imageUrl)
            : '/images/logo.png';
        const desc = wardrobe.description || 'Premium modular wardrobe design.';

        return `
            <div class="col-md-6 col-lg-4" data-aos="fade-up">
                <div style="overflow:hidden;border:1px solid rgba(201,168,76,0.12);background:#fff;transition:all 0.4s ease;"
                     onmouseenter="this.style.transform='translateY(-6px)';this.style.boxShadow='0 20px 40px rgba(10,22,40,0.12)';this.style.borderColor='#c9a84c';"
                     onmouseleave="this.style.transform='';this.style.boxShadow='';this.style.borderColor='rgba(201,168,76,0.12)';">
                    <img src="${imageUrl}" alt="${wardrobe.name}"
                         style="width:100%;height:260px;object-fit:cover;display:block;transition:transform 0.6s ease;"
                         onmouseenter="this.style.transform='scale(1.05)';"
                         onmouseleave="this.style.transform='';">
                    <div style="padding:24px 28px;">
                        <div style="font-family:'Montserrat',sans-serif;font-size:0.6rem;letter-spacing:4px;text-transform:uppercase;color:#c9a84c;margin-bottom:8px;">${wardrobe.category || 'Wardrobe'}</div>
                        <h5 style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;font-weight:400;color:#0a1628;margin-bottom:8px;">${wardrobe.name}</h5>
                        <p style="font-size:0.78rem;font-weight:300;color:rgba(10,22,40,0.55);line-height:1.8;margin:0;">${desc}</p>
                    </div>
                </div>
            </div>`;
    }
});
