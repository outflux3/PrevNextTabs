/**
 * PrevNextTabs: fill in the prev/next links once the ajax request returns
 *
 */
$(document).ready(function() {

	var $prev = $('.prev-next-links .uk-pagination-previous a');
	var $next = $('.prev-next-links .uk-pagination-next a');
	if(!$prev.length && !$next.length) return;

	var id = parseInt(new URLSearchParams(window.location.search).get('id'), 10);
	if(!id) return;

	var adminUrl = ProcessWire.config.urls.admin;

	function setLink($link, pageId, title) {
		if(!pageId) return;
		$link.prop('href', adminUrl + 'page/edit/?id=' + pageId).prop('title', title);
	}

	$.get('?prevNextTabs=' + id, function(response) {

		// spinners become arrows
		$prev.find('i').removeClass('fa-spinner fa-spin').addClass('fa-angle-left');
		$next.find('i').removeClass('fa-spinner fa-spin').addClass('fa-angle-right');

		// at either end, wrap around to the last/first sibling
		if(response.prev) {
			setLink($prev, response.prev, response.prevTitle);
		} else {
			setLink($prev, response.last, response.lastTitle);
		}

		if(response.next) {
			setLink($next, response.next, response.nextTitle);
		} else {
			setLink($next, response.first, response.firstTitle);
		}

		// jQuery UI tooltip escapes the title text
		if($.fn.tooltip) $prev.add($next).tooltip();

	}, 'json');

});
