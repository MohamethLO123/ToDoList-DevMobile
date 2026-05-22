$(document).ready(function () {

    var taches = [];

    function afficherTaches() {
        $('#task-list').empty();

        if (taches.length === 0) {
            $('#empty-msg').show();
            $('#task-count').text('(0)');
            return;
        }

        $('#empty-msg').hide();
        $('#task-count').text('(' + taches.length + ')');

        $.each(taches, function (index, tache) {
            var li = $('<li>');

            if (tache.terminee) {
                li.addClass('terminee');
            }

            var numero = $('<span>').addClass('task-numero').text((index + 1) + '.');
            var texte  = $('<span>').addClass('task-text').text(tache.texte);

            texte.on('click', function () {
                taches[index].terminee = !taches[index].terminee;
                afficherTaches();
            });

            // Swipe left pour supprimer
            var touchStartX = 0;
            li.on('touchstart', function (e) {
                touchStartX = e.originalEvent.changedTouches[0].clientX;
            });
            li.on('touchend', function (e) {
                var deltaX = e.originalEvent.changedTouches[0].clientX - touchStartX;
                if (deltaX < -60) {
                    $(this).addClass('swipe-out');
                    var i = index;
                    setTimeout(function () {
                        taches.splice(i, 1);
                        afficherTaches();
                    }, 250);
                }
            });

            li.append(numero, texte);
            $('#task-list').append(li);
        });
    }

    function ajouterTache() {
        var texte = $('#task-input').val().trim();
        if (texte === '') {
            $('#task-input').focus();
            return;
        }
        taches.push({ texte: texte, terminee: false });
        $('#task-input').val('');
        afficherTaches();
        $('#task-input').focus();
    }

    $('#btn-ajouter').on('click', function () {
        ajouterTache();
    });

    $('#task-input').on('keydown', function (e) {
        if (e.key === 'Enter') {
            ajouterTache();
        }
    });

    $('#btn-reinitialiser').on('click', function () {
        if (taches.length === 0) return;
        taches = [];
        afficherTaches();
    });

    afficherTaches();
});
