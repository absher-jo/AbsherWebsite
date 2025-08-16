$(document).ready(function () {
	
    function screen_slider() {
        var owl = $(".screen-slider");
        owl.owlCarousel({
            loop: true,
            margin: -50,
            navigation: true,
            items: 5,
            smartSpeed: 1000,
            dots: true,
            nav: true,
            autoplay: true,
            center: true,
            autoplayTimeout: 2000,
            dotsEach: true,
            responsive: {
                0: {
                    items: 1,
					margin: 0
                },
                480: {
                    items: 1,
					margin: 0
                },
                767: {
                    items: 2,
					margin: 30
                },
                992: {
                    items: 5
                },
                1920: {
                    items: 5
                }
            }
        });
		 $( ".owl-prev").html('<span class="arrow-left"></span>');
		 $( ".owl-next").html('<span class="arrow-right"></span>');
	}
    screen_slider();
	
$("#goto-aboutus").click(function() {
    $('html, body').animate({
        scrollTop: $("#aboutus").offset().top
    }, 2000);
}),
$("#goto-features").click(function() {
    $('html, body').animate({
        scrollTop: $("#features").offset().top
    }, 2000);
}),
$("#goto-screenshot").click(function() {
    $('html, body').animate({
        scrollTop: $("#screenshot").offset().top
    }, 2000);
});
$("#goto-contact").click(function() {
    $('html, body').animate({
        scrollTop: $("#contact").offset().top
    }, 2000);
});
$("#goto2-aboutus").click(function() {
    $('html, body').animate({
        scrollTop: $("#aboutus").offset().top
    }, 2000);
}),
$("#goto2-features").click(function() {
    $('html, body').animate({
        scrollTop: $("#features").offset().top
    }, 2000);
}),
$("#goto2-screenshot").click(function() {
    $('html, body').animate({
        scrollTop: $("#screenshot").offset().top
    }, 2000);
});
$("#goto2-contact").click(function() {
    $('html, body').animate({
        scrollTop: $("#contact").offset().top
    }, 2000);
});
$("#footer-aboutus").click(function() {
    $('html, body').animate({
        scrollTop: $("#aboutus").offset().top
    }, 2000);
}),
$("#footer-features").click(function() {
    $('html, body').animate({
        scrollTop: $("#features").offset().top
    }, 2000);
}),
$("#footer-screenshot").click(function() {
    $('html, body').animate({
        scrollTop: $("#screenshot").offset().top
    }, 2000);
});
	
//in case js in turned off
   $(window).on('load', function () {
        $("#header-scroll").removeClass("h-fixed")
  });

$(window).scroll(function () {
     var sc = $(window).scrollTop()
    if (sc > 1) {
        $("#header-scroll").addClass("h-fixed")
    } else {
        $("#header-scroll").removeClass("h-fixed")
    }
});

//scrollspy
$(window).on('scroll', function () {
   var sections = $('section')
    , nav = $('.head-links')
    , nav_height = nav.outerHeight()
    , cur_pos = $(this).scrollTop();
  sections.each(function() {
    var top = $(this).offset().top - nav_height,
        bottom = top + $(this).outerHeight();
 
    if (cur_pos >= top && cur_pos <= bottom) {
      nav.find('a').removeClass('active');
      sections.removeClass('active');
 
      $(this).addClass('active');
      nav.find('a[href="#'+$(this).attr('id')+'"]').addClass('active');
    }
  });
});

	
	
	
		var menu = document.getElementById("main_menu");
		var btnico = document.getElementById("nav-trigger");
	$('#nav-trigger').on('click', function() {
		
		menu.classList.toggle("active");
		btnico.classList.toggle("cansel");
		$(".overlapblackbg").toggleClass('active');
		
	});
    $(".overlapblackbg ").on('click', function() {
		
		menu.classList.toggle("active");
		btnico.classList.toggle("cansel");
		$(".overlapblackbg").toggleClass('active');

    });	
    $(".menu-link ").on('click', function() {
		
		menu.classList.toggle("active");
		btnico.classList.toggle("cansel");
		$(".overlapblackbg").toggleClass('active');

    });	
	
});

  	/*====================================
    WOW JS
    ======================================*/	

	new WOW().init();

