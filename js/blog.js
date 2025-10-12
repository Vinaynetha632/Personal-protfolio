// ================== DOM READY ==================
document.addEventListener("DOMContentLoaded", () => {
    // ================== MENU TOGGLE ==================
    const menuToggle = document.getElementById("menu-toggle");
    const mobileMenu = document.getElementById("mobileMenu");
    const overlay = document.getElementById("menuOverlay");

    if (menuToggle && mobileMenu) {
        // Function to close the menu
        const closeMenu = () => {
            mobileMenu.classList.remove("active");
            menuToggle.textContent = "☰"; // Reset to hamburger icon
            if (overlay) overlay.classList.remove("show");
            document.body.style.overflow = "auto"; // Re-enable body scrolling
        };

        menuToggle.addEventListener("click", () => {
            const isActive = mobileMenu.classList.toggle("active");

            // Change the icon dynamically
            menuToggle.textContent = isActive ? "✖" : "☰";

            // Show/hide overlay
            if (overlay) overlay.classList.toggle("show", isActive);

            // Prevent body scroll when menu is open
            document.body.style.overflow = isActive ? "hidden" : "auto";
        });

        // Close when any link is clicked
        mobileMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        // Close when overlay clicked
        if (overlay) {
            overlay.addEventListener("click", closeMenu);
        }
    }

    // Rest of your JavaScript code...
});
	// NOTE: The separate overlay click handler was merged into the main menu section.

	// ================== ACTIVE LINK HIGHLIGHT ==================
	// Uses 'window.location.href' for full comparison
	const navItems = document.querySelectorAll(".nav-links li a");
	navItems.forEach(link => {
		if (link.href === window.location.href) link.classList.add("active");
	});

	// ================== CONTACT FORM AJAX ==================
	const contactForm = document.querySelector(".contact-form");
	if (contactForm) {
		contactForm.addEventListener("submit", async (e) => {
			e.preventDefault();
			const form = e.target;
			const data = new FormData(form);

			try {
				const response = await fetch(form.action, {
					method: form.method,
					body: data,
					// Typically for form submission services like Formspree, you need this header
					headers: { "Accept": "application/json" }
				});

				if (response.ok) {
					alert("✅ Your message has been sent successfully!");
					form.reset();
				} else {
					// Attempt to read error message from response if available
					let errorMessage = "❌ Oops! Something went wrong. Please try again.";
					try {
						const result = await response.json();
						if (result.error) errorMessage = `❌ Error: ${result.error}`;
					} catch (e) {
						// Ignore JSON parsing errors if response isn't JSON
					}
					alert(errorMessage);
				}
			} catch (error) {
				console.error("Form submit error:", error);
				alert("⚠️ Network error. Please try again later.");
			}
		});
	}

	// ================== TESTIMONIALS SLIDER ==================
	const cards = document.querySelectorAll(".testimonial-card");
	const dots = document.querySelectorAll(".dot");
	const prevBtn = document.querySelector(".nav-btn.prev");
	const nextBtn = document.querySelector(".nav-btn.next");
	let index = 0;
	let autoSlide;

	if (cards.length > 0) { // Ensure there is at least one card

		function showTestimonial(i) {
			cards.forEach((card, idx) => card.classList.toggle("active", idx === i));
			dots.forEach((dot, idx) => dot.classList.toggle("active", idx === i));
		}

		function nextTestimonial() {
			index = (index + 1) % cards.length;
			showTestimonial(index);
		}

		function prevTestimonial() {
			index = (index - 1 + cards.length) % cards.length;
			showTestimonial(index);
		}

		// Event listeners
		if (nextBtn) nextBtn.addEventListener("click", () => { nextTestimonial(); resetAutoSlide(); });
		if (prevBtn) prevBtn.addEventListener("click", () => { prevTestimonial(); resetAutoSlide(); });

		if (dots.length === cards.length) { // Ensure dots match cards
			dots.forEach((dot, i) => {
				dot.addEventListener("click", () => {
					index = i;
					showTestimonial(index);
					resetAutoSlide();
				});
			});
		}

		showTestimonial(index);

		// Auto-slide functions
		function startAutoSlide() { autoSlide = setInterval(nextTestimonial, 5000); }
		function resetAutoSlide() { clearInterval(autoSlide); startAutoSlide(); }
		startAutoSlide();
	}

	// ================== SMOOTH SCROLL ==================
	const anchorLinks = document.querySelectorAll('a[href^="#"]');
	anchorLinks.forEach(link => {
		link.addEventListener("click", (e) => {
			const hash = link.getAttribute("href");

			// Only proceed if it's not just '#' and a target element exists
			if (hash && hash.length > 1) {
				const target = document.querySelector(hash);

				if (target) {
					e.preventDefault(); // Prevent default only if we found a valid target
					target.scrollIntoView({ behavior: "smooth" });

					// Optional: Update the URL hash after scrolling
					// window.history.pushState(null, null, hash); 
				}
			}
		});
	});;