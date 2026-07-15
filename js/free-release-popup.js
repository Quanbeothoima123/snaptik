// Keep the original script's mount point so it cannot throw, but never display its rating widget.
const ratingWidget = document.querySelector('.rate');
if (ratingWidget) ratingWidget.hidden = true;
