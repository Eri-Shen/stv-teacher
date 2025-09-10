var titlealllen = [];

$(document).ready(function(){
    $(".c-title").each(function(){
        titlealllen.push($(this).text())
    });
    cutString();
    $(window).resize(cutString);
});

function cutString(){
    $(".c-title").each(function(i) {
        var nowwidth = $(window).width();
        console.log(nowwidth);
        if (1200 > nowwidth && nowwidth > 760) {
            var curTitle = titlealllen[i];
            if (titlealllen[i].length > 12) {
                $(this).text(curTitle.substring(0, 11)+"...");
            } else{
                $(this).text(curTitle);
            }
        } else {
            var curTitle2 = titlealllen[i];
            if (titlealllen[i].length > 16){   
                $(this).text(curTitle2.substring(0, 15)+"...");
            }
            else{
                $(this).text(curTitle2);
            }
        }
    });
}
