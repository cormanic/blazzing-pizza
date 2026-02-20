(function () {
    var hideTimer = null;

    window.blazingPizzaShowLearningToast = function () {
        var container = document.getElementById('learning-toast');
        if (!container) {
            return;
        }

        container.style.display = 'block';

        if (hideTimer) {
            clearTimeout(hideTimer);
        }

        hideTimer = setTimeout(function () {
            container.style.display = 'none';
        }, 5000);
    };
})();
