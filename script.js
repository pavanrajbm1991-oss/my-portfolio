
$(function () {
    console.log('Welcome to my resume website!');

    $('.toggle-details').on('click', function () {
        const $button = $(this);
        const $details = $button.siblings('.project-details');
        const isHidden = $details.is(':hidden');

        $details.stop(true, true).slideToggle(200);

        $button.text(isHidden ? 'Hide Details' : 'Show Details');
    });

    const $backToTopBtn = $('#back-to-top');

    const toggleBackToTopVisibility = () => {
        if ($(window).scrollTop() > 200) {
            $backToTopBtn.fadeIn(200);
        } else {
            $backToTopBtn.fadeOut(200);
        }
    };

    toggleBackToTopVisibility();

    $(window).on('scroll', toggleBackToTopVisibility);

    $backToTopBtn.on('click', function () {
        $('html, body').animate({ scrollTop: 0 }, 500);
    });

    const $contactForm = $('#contact-form');
    const $responseMessage = $('#responseMessage');

    const showResponse = (message, isSuccess = true) => {
        if (!$responseMessage.length) return;

        $responseMessage
            .stop(true, true)
            .hide()
            .text(message)
            .removeClass('error success')
            .addClass(isSuccess ? 'success' : 'error')
            .fadeIn(200);
    };

    $contactForm.on('submit', function (e) {
        e.preventDefault();

        const name = $('#name').val().trim();
        const email = $('#email').val().trim();
        const message = $('#message').val().trim();

        if (!name || !email || !message) {
            showResponse('Please fill in all fields before submitting.', false);
            return;
        }
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            showResponse('Please enter a valid email address.', false);
            return;
        }

        showResponse(`Thank you for your message, ${name}! I will get back to you soon.`);

        this.reset();
    });
});
