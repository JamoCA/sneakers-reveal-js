document.querySelectorAll( "[data-replay]" ).forEach( function( button ) {
	button.addEventListener( "click", function() {
		button.blur();
		window.SneakersReveal.run( { style: button.getAttribute( "data-replay" ) } );
	} );
} );
