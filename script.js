$(document).ready(function(){
  console.log("jQuery is ready!");

  // Task 1 Selectors & CSS
  $('#changeContent').click(function(){
    $('#byID').text('Text by id changed');
    $('.byClass').html('<b>Class changed</b>');
    $('span').css('color', 'red');
  });

  // Task 2 Visibility Methods
  $('#hideBtn').click(() => $('#togglePara').hide());
  $('#showBtn').click(() => $('#togglePara').show());
  $('#toggleBtn').click(() => $('#togglePara').toggle());

  // Task 3 Fade Methods
  $('#fadeInBtn').click(() => $('#fadeImg').fadeIn());
  $('#fadeOutBtn').click(() => $('#fadeImg').fadeOut());
  $('#fadeToggleBtn').click(() => $('#fadeImg').fadeToggle());

  // Task 4 Slide Methods
  $('#slideDownBtn').click(() => $('#panel').slideDown());
  $('#slideUpBtn').click(() => $('#panel').slideUp());
  $('#slideToggleBtn').click(() => $('#panel').slideToggle());

  // Task 5 Add/Remove Elements
  $('#addItem').click(() => $('#itemList').append('<li>New item</li>'));
  $('#removeItem').click(() => $('#itemList li:last').remove());

  // Task 6 Modifying Attributes
  $('#changeSrcBtn').click(() => $('#changeSrc').attr('src', '2ndpicture.jpg'));
  $('#changeHrefBtn').click(() => {
  $('#changeHref').attr('href', 'https://www.instagram.com/'); 
  $('#changeHref').text('Instagram'); 
});
  // Task 7 Form Interaction
  $('#nameInput, #emailInput').on('input', () => {
    let name = $('#nameInput').val();
    let email = $('#emailInput').val();
    $('#liveOutput').text(name + ' | ' + email);
  });

  // Task 8 Basic Animation
  $('#animateBtn').click(() => {
    $('#animationSquare').animate({ width: '200px', height: '200px', left: '+=100px' }, 1000);
  });

  // Task 9 Sequential Animations
  $('#seqAnimBtn').click(() => {
    $('#animationSquare').animate({ left: "+=100" }, 500)
                         .animate({ top: "+=100" }, 500)
                         .animate({ width: "50px", height: "50px" }, 500)
                         .animate({ left: "0", top: "0", width: "100px", height: "100px" }, 500);
  });

  // Task 10 Combined Animation
  $('#combAnimBtn').click(() => {
    $('#animationSquare').animate({
      opacity: 0.5,
      width: "150px",
      left: "+=75px"
    }, 700);
  });

  // Task 11 Mini Project - Image Gallery
  $('.gallery img').on('mouseenter', function(){
    $(this).fadeTo(200, 0.5);
  }).on('mouseleave', function(){
    $(this).fadeTo(200, 1);
  }).on('click', function(){
    $('.gallery img').removeClass('active');
    $(this).addClass('active');
  });

});
