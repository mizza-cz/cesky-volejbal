$(".js-topPub-slider").each(function () {
  const slider = $(this);

  if (slider.children(".pub").length < 2) return;

  slider.slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    infinite: true,
    fade: true,
    cssEase: "ease-in-out",
    speed: 800,
    autoplay: true,
    autoplaySpeed: 5000,
    arrows: false,
    dots: false,
    pauseOnHover: false,
    pauseOnFocus: false,
    adaptiveHeight: false,
    accessibility: true,
  });
});
