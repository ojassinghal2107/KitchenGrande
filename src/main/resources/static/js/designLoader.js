document.addEventListener('DOMContentLoaded', () => {
    const loadDesignsBtn = document.getElementById('load-designs-btn');
    const container = document.getElementById('design-cards-container');
    const loadingIndicator = document.getElementById('loading-indicator');

    if (!loadDesignsBtn || !container) return;

    loadDesignsBtn.addEventListener('click', () => {
        loadDesignsBtn.disabled = true;
        if (loadingIndicator) {
            loadingIndicator.innerHTML = '<div class="text-center py-3"><div class="spinner-border" style="color:#c9a84c;" role="status"></div><p class="mt-3" style="font-family:\'Montserrat\',sans-serif;font-size:0.78rem;color:rgba(10,22,40,0.4);">Loading designs...</p></div>';
        }

        fetch('/designs')
            .then(response => {
                if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
                return response.json();
            })
            .then(designs => {
                if (loadingIndicator) loadingIndicator.innerHTML = '';
                container.innerHTML = '';

                if (!designs || designs.length === 0) {
                    container.innerHTML = '<div class="col-12 text-center py-5"><p style="font-family:\'Cormorant Garamond\',serif;font-size:1.3rem;font-weight:300;color:rgba(10,22,40,0.35);">No designs available right now.</p></div>';
                    return;
                }

                designs.forEach(design => {
                    container.insertAdjacentHTML('beforeend', createDesignCard(design));
                });

                if (typeof AOS !== 'undefined') AOS.refresh();
            })
            .catch(error => {
                console.error('Error:', error);
                if (loadingIndicator) loadingIndicator.innerHTML = '<p class="text-danger text-center">Error loading designs. Please try again.</p>';
                loadDesignsBtn.disabled = false;
            });
    });

    function createDesignCard(design) {
        const imageUrl = design.imageUrl
            ? (design.imageUrl.startsWith('/') ? design.imageUrl : '/' + design.imageUrl)
            : '/images/logo.png';
        const desc = design.description || 'Premium Modular Design';

        return `
            <div class="col-md-6 col-lg-4" data-aos="fade-up">
                <div style="overflow:hidden;border:1px solid rgba(201,168,76,0.12);background:#fff;transition:all 0.4s ease;"
                     onmouseenter="this.style.transform='translateY(-6px)';this.style.boxShadow='0 20px 40px rgba(10,22,40,0.12)';this.style.borderColor='#c9a84c';"
                     onmouseleave="this.style.transform='';this.style.boxShadow='';this.style.borderColor='rgba(201,168,76,0.12)';">
                    <img src="${imageUrl}" alt="${design.name}"
                         style="width:100%;height:260px;object-fit:cover;display:block;transition:transform 0.6s ease;"
                         onmouseenter="this.style.transform='scale(1.05)';"
                         onmouseleave="this.style.transform='';">
                    <div style="padding:24px 28px;">
                        <div style="font-family:'Montserrat',sans-serif;font-size:0.6rem;letter-spacing:4px;text-transform:uppercase;color:#c9a84c;margin-bottom:8px;">${design.category || 'Kitchen'}</div>
                        <h5 style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;font-weight:400;color:#0a1628;margin-bottom:8px;">${design.name}</h5>
                        <p style="font-size:0.78rem;font-weight:300;color:rgba(10,22,40,0.55);line-height:1.8;margin:0;">${desc}</p>
                    </div>
                </div>
            </div>`;
    }
});
