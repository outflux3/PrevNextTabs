/**
 * PrevNextTabs: fill in the prev/next links once the ajax request returns
 *
 */
$(document).ready(function() {

	var id = parseInt(new URLSearchParams(window.location.search).get('id'), 10);
	if(!id) return;

	var adminUrl = (typeof ProcessWire !== 'undefined' ? ProcessWire.config : config).urls.admin;

	// Prev/Next in Tabs -----
	var nextLink = $('#_ProcessPageEditNext'),
		prevLink = $('#_ProcessPageEditPrev');

	var $prev = $('.prev-next-links .uk-pagination-previous a, .prev-next-links .pagination-previous a').add(prevLink);
	var $next = $('.prev-next-links .uk-pagination-next a, .prev-next-links .pagination-next a').add(nextLink);

	// nothing to fill in (template not enabled for this page)
	if(!$prev.length && !$next.length) return;

	// UiKit Required Mods for Tabs -----
	nextLink.parent().addClass('nextLink');
	prevLink.parent().addClass('prevLink');
	if(prevLink.hasClass('space-right')) prevLink.parent().addClass('spaceRight');

	// keep WireTabs from treating the links as tabs
	nextLink.add(prevLink).on('click', function(e) {
		e.stopPropagation();
	});

	function setLink($links, pageId, title) {
		if(!pageId) return;
		$links.prop('href', adminUrl + 'page/edit/?id=' + pageId).prop('title', title);
	}

	$.get('?prevNextTabs=' + id, function(response) {

		// spinners become arrows
		$('.prev-next-links .uk-pagination-previous a i, .prev-next-links .pagination-previous a i').removeClass('fa-spinner fa-spin').addClass('fa-angle-left');
		$('.prev-next-links .uk-pagination-next a i, .prev-next-links .pagination-next a i').removeClass('fa-spinner fa-spin').addClass('fa-angle-right');
		prevLink.find('i').removeClass('fa-spinner fa-spin').addClass('fa-angle-double-left');
		nextLink.find('i').removeClass('fa-spinner fa-spin').addClass('fa-angle-double-right');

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
