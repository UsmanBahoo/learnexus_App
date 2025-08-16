var config = {
    "#lx-select": { allowClear: true, minimumResultsForSearch: Infinity },
    "#lx-select2": { allowClear: true, minimumResultsForSearch: Infinity },
};
for (var selector in config) {
    jQuery(selector).select2(config[selector]);
}
// intialize mcustom scrollbar in select2
jQuery('select').on('select2:open', function (e) {
    jQuery('.select2-results__options').mCustomScrollbar('destroy');
    setTimeout(function () {
        jQuery('.select2-results__options').mCustomScrollbar();
    }, 0);
});

let asideMenuList = jQuery(".lx-header-user")
jQuery(asideMenuList).on("click",function(){
  let _this = jQuery(this);
  jQuery(asideMenuList).not(this).removeClass("active");
  _this.toggleClass("active");
})