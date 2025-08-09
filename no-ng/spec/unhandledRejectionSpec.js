it('triggers an unhandled rejection', function(done) {
	Promise.reject(new Error('nope'));

	// Make sure the unhandled rejection event has plenty of time to fire before
	// Jasmine finishes running. This helps distinguish between timing issues
	// (event is firing a bit later than usual) and the event not firing at all.
	setTimeout(done, 1000);
});
