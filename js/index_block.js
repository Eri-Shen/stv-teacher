$(function(){
    $("#gotop").click(function(){
        jQuery("html,body").animate({
            scrollTop:0
        },1000);
    });
    $(window).scroll(function() {
        if ( $(this).scrollTop() > 300){
            $('#gotop').fadeIn("fast");
        } else {
            $('#gotop').stop().fadeOut("fast");
        }
    });
});
$(".collapse").addClass("bgcolor");
$(".navbar-brand").hide();
$(window).scroll(function(evt){

  if ($(window).scrollTop()>1){
    $(".navbar").removeClass("navbar-top");
    $(".collapse").removeClass("bgcolor");
    $(".navbar-brand").addClass("logo");
    $(".navbar-brand").show();
  }
  else{
    console.log($(window).scrollTop());
    $(".navbar").addClass("navbar-top");
    $(".collapse").addClass("bgcolor");
    $(".navbar-brand").removeClass("logo");    
    $(".navbar-brand").hide();
  }
});

var titlelen = 16; // 超過16個字以"..."取代
    $(".c-title").each(function(){
        if($(this).text().length > titlelen){
            var $text=$(this).text().substring(0,titlelen-1)+"...";
            $(this).text($text);
        }
    });
var speakerlen = 26; // 超過50個字以"..."取代
    $(".speaker").each(function(){
        if($(this).text().length > speakerlen){
            var $text=$(this).text().substring(0,speakerlen-1)+"...";
            $(this).text($text);
        }
    });