/* -----------------------------------------------------------------------------



File:           JS Core
Version:        1.0
Last change:    00/00/00 
-------------------------------------------------------------------------------- */
(function() {
	"use strict";
  
	var AFLI = {
	  init: function() {
		this.Basic.init();  
	  },
  
	  Basic: {
		init: function() {		
		  this.PortfolioFilterImage();
		  this.ArrowButtonFunctionality(); // Added new function for arrow functionality
		},
  
		PortfolioFilterImage: function() {
		  jQuery(window).on('load', function(){
			$('.filtr-container').imagesLoaded(function(){});
			var filterizd = $('.filtr-container');
  
			if(filterizd.length) {
			  filterizd.filterizr({
				layout: 'sameWidth',
			  });
			  $('.filtr-button').on('click', function() {
				$('.filtr-button.filtr-active').removeClass('filtr-active');
				$(this).addClass('filtr-active');
			  });
			}
		  });
		  let imageBins = gsap.timeline({
			scrollTrigger: {
			  trigger: ".portfolio-img",
			  start: "top bottom",
			  markers: false,
			  scrub: 1,
			  end: "bottom center"
			}
		  });
		  imageBins.to(".portfolio-img img", {
			scale: 1.15,
			duration: 1,
		  });
		  $('[data-countdown]').each(function () {
			var $this = $(this),
			finalDate = $(this).data('countdown');
			if (!$this.hasClass('countdown-full-format')) {
			  $this.countdown(finalDate, function (event) {
				$this.html(event.strftime('<div class="single"><h1>%D</h1><p>Days</p></div> <div class="single"><h1>%H</h1><p>Hours</p></div> <div class="single"><h1>%M</h1><p>Minutes</p></div> <div class="single"><h1>%S</h1><p>Second</p></div>'));
			  });
			} else {
			  $this.countdown(finalDate, function (event) {
				$this.html(event.strftime('<div class="single"><h1>%Y</h1><p>Years</p></div> <div class="single"><h1>%m</h1><p>Months</p></div> <div class="single"><h1>%W</h1><p>Weeks</p></div> <div class="single"><h1>%d</h1><p>Days</p></div> <div class="single"><h1>%H</h1><p>Hours</p></div> <div class="single"><h1>%M</h1><p>Minutes</p></div> <div class="single"><h1>%S</h1><p>Second</p></div>'));
			  });
			}
		  });
  
		  $('.bi-text-scroll-item-1').marquee({
			speed: 10,
			gap: 20,
			delayBeforeStart: 0,
			direction: 'right',
			duplicated: true,
			pauseOnHover: true,
			startVisible: true,
		  });
		  $('.bi-text-scroll-item-2').marquee({
			speed: 10,
			gap: 20,
			delayBeforeStart: 0,
			direction: 'left',
			duplicated: true,
			pauseOnHover: true,
			startVisible: true,
		  });
		  $('.bi-service-scroll-area').marquee({
			speed: 10,
			gap: 0,
			delayBeforeStart: 0,
			direction: 'left',
			duplicated: true,
			pauseOnHover: true,
			startVisible: true,
		  });
		  $('.text_scroller_1').marquee({
			speed: 10,
			gap: 20,
			delayBeforeStart: 0,
			direction: 'right',
			duplicated: true,
			pauseOnHover: true,
			startVisible: true,
		  });
		  $('.text_scroller_2').marquee({
			speed: 10,
			gap: 20,
			delayBeforeStart: 0,
			direction: 'left',
			duplicated: true,
			pauseOnHover: true,
			startVisible: true,
		  });
		  $('.text_scroller_3').marquee({
			speed: 10,
			gap: 20,
			delayBeforeStart: 0,
			direction: 'left',
			duplicated: true,
			pauseOnHover: true,
			startVisible: true,
		  });
		  $(document).on('click', '.bi-why-choose-text_3 .accordion-item', function(){
			$(this).addClass('faq_bg').siblings().removeClass('faq_bg');
		  });
		  $(".price-first-item").hover(function(){
			$(".bi-pricing-plan-content-4").addClass("is-active");  
		  }, function() {
			$(".bi-pricing-plan-content-4").removeClass("is-active");
		  });
		  $(".price-last-item").hover(function(){
			$(".bi-pricing-plan-content-4").addClass("is-last-active");  
		  }, function() {
			$(".bi-pricing-plan-content-4").removeClass("is-last-active");
		  });
		},
  
		// Added new method for arrow button functionality
		ArrowButtonFunctionality: function() {
			// Get reference to the arrow buttons
			const topRightArrow = $('.col-4:eq(0) .bi-arrow-right').closest('a');
			const bottomLeftArrow = $('.col-4:eq(1) .bi-arrow-left').closest('a');
			
			// Get reference to the scrolling list containers
			const scrollerContainer1 = $('.text_scroller_1 ul');
			const scrollerContainer2 = $('.text_scroller_2 ul');
			
			// Flags to track if animations are in progress
			let animationInProgress1 = false;
			let animationInProgress2 = false;
			
			// Top right arrow click handler (only moves the top slider)
			topRightArrow.on('click', function(e) {
			  e.preventDefault();
			  
			  // Prevent multiple clicks during animation
			  if (animationInProgress1) return;
			  animationInProgress1 = true;
			  
			  // Pause marquee temporarily
			  $('.text_scroller_1').marquee('pause');
			  
			  // Fast animation for moving items (right direction)
			  gsap.to(scrollerContainer1.find('li'), {
				x: 100, // Move left (for right-scrolling marquee)
				duration: 0.3,
				stagger: 0.02,
				onComplete: function() {
				  // Move last item to the beginning (for right-to-left movement)
				  const items = scrollerContainer1.find('li');
				  const lastItem = items.slice(-1).detach();
				  scrollerContainer1.prepend(lastItem);
				  
				  // Reset position for next animation
				  gsap.set(scrollerContainer1.find('li'), { x: 0 });
				  
				  // Resume marquee with the new order
				  $('.text_scroller_1').marquee('resume');
				  
				  // Allow new animations
				  animationInProgress1 = false;
				}
			  });
			});
			
			// Bottom left arrow click handler (only moves the bottom slider)
			bottomLeftArrow.on('click', function(e) {
			  e.preventDefault();
			  
			  // Prevent multiple clicks during animation
			  if (animationInProgress2) return;
			  animationInProgress2 = true;
			  
			  // Pause marquee temporarily
			  $('.text_scroller_2').marquee('pause');
			  
			  // Fast animation for moving items
			  gsap.to(scrollerContainer2.find('li'), {
				x: -100, // Move left (for left-scrolling marquee)
				duration: 0.3,
				stagger: 0.02,
				onComplete: function() {
				  // Move first item to the end
				  const items = scrollerContainer2.find('li');
				  const firstItem = items.slice(0, 1).detach();
				  scrollerContainer2.append(firstItem);
				  
				  // Reset position
				  gsap.set(scrollerContainer2.find('li'), { x: 0 });
				  
				  // Resume marquee with the new order
				  $('.text_scroller_2').marquee('resume');
				  
				  // Allow new animations
				  animationInProgress2 = false;
				}
			  });
			});
		  }
	  }
	};
  
	jQuery(document).ready(function() {
	  AFLI.init();
	});
  
  })();