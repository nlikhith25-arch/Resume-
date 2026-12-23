$(function () {
  // Mobile navigation menu
  $('.menu-toggle').on('click', function () {
    $('.nav-links').toggleClass('open');
  });

  // Automatically display the current year in the footer
  $('#year').text(new Date().getFullYear());

  // Small welcome interaction on the home page
  $('.hero .btn').on('click', function () {
    $('.hero').addClass('visited');
  });
});
