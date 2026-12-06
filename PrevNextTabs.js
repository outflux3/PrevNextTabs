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

	// UIkit tooltip renders its title as HTML, so escape the page title
	function setLink($link, pageId, title) {
		if(!pageId) return;
		$link.prop('href', adminUrl + 'page/edit/?id=' + pageId).attr('aria-label', title);
		if(typeof UIkit !== 'undefined' && UIkit.tooltip) {
			UIkit.tooltip($link[0], { title: $('<div>').text(title).html(), pos: 'bottom-right' });
		} else {
			$link.prop('title', title);
		}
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

	}, 'json');

});
