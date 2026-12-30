var br_saved_timeout;
var br_savin_ajax = false;
(function ($){
    $(document).ready( function () {
        $(document).on('click', '.br_notices_page_add', function(event) {
            event.preventDefault();
            var $button = $(this);
            var $field = $button.closest('td');
            var $select = $field.find('.br_notices_page_select');
            var $pages = $field.find('.br_notices_pages');
            var pageId = $select.val();
            if ($pages.children('.id_' + pageId).length) {
                return;
            }

            var $page = $('<li>', { class: 'br_notices_page_id id_' + pageId });
            $('<input>', {
                type: 'hidden',
                name: 'br-cart_notices-options[pages][]',
                value: pageId,
            }).appendTo($page);
            $('<button>', {
                type: 'button',
                class: 'button br_notices_page_remove',
                text: $select.find('option:selected').text(),
            }).toggleClass('not_berocket_button', $button.hasClass('not_berocket_button')).appendTo($page);
            $pages.append($page);
        });
        $(document).on('click', '.br_notices_page_remove', function(event) {
            $(this).parents('.br_notices_page_id').remove();
        });

        $(document).on('click', '.br_notice_campaign_schedule_clear', function() {
            $('#br_notice_campaign_start, #br_notice_campaign_end').val('');
        });

        function check_br_notice_progress() {
            $('.br_notice_progress_settings').toggle($('.br_notice_show_progress').prop('checked'));
        }
        check_br_notice_progress();
        $(document).on('change', '.br_notice_show_progress', check_br_notice_progress);
        
        function check_br_notice_fix_duplicate() {
            if( $('.br_notice_fix_duplicate').prop('checked') ) {
                $('.br_notice_fix_duplicate_show').show();
            } else {
                $('.br_notice_fix_duplicate_show').hide();
            }
        }
        check_br_notice_fix_duplicate();
        $(document).on('change', '.br_notice_fix_duplicate', check_br_notice_fix_duplicate);
        
        function check_br_notice_not_fix_duplicate() {
            if( $('.br_notice_not_fix_duplicate').prop('checked') ) {
                $('.br_notice_fix_duplicate_all').show();
                $('.br_notice_not_fix_duplicate_all').hide();
            } else {
                $('.br_notice_fix_duplicate_all').hide();
                $('.br_notice_not_fix_duplicate_all').show();
            }
        }
        check_br_notice_not_fix_duplicate();
        $(document).on('change', '.br_notice_not_fix_duplicate', check_br_notice_not_fix_duplicate);
    });
})(jQuery);
